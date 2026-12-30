import { createHash, randomUUID } from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { getDatabasePool } from '../config/database.js';
import { env } from '../config/env.js';
import {
  findActiveUserById,
  findUserByEmail,
  insertRefreshToken,
  insertUser,
  insertUserProfile,
  lockActiveRefreshToken,
  revokeRefreshToken,
} from '../repositories/auth.repository.js';
import { AppError } from '../utils/app-error.js';

const PASSWORD_COST = 12;
const hashToken = (token) => createHash('sha256').update(token).digest('hex');

function publicUser(row) {
  return {
    userId: String(row.userId),
    email: row.email,
    role: row.role,
    nickname: row.nickname,
    introduction: row.introduction ?? null,
    profileImageUrl: row.profileImageUrl ?? null,
  };
}

function issueTokens(user) {
  const accessToken = jwt.sign(
    { tokenType: 'access', role: user.role },
    env.JWT_ACCESS_SECRET,
    { algorithm: 'HS256', subject: String(user.userId), expiresIn: env.JWT_ACCESS_TTL_SECONDS },
  );
  const refreshToken = jwt.sign(
    { tokenType: 'refresh' },
    env.JWT_REFRESH_SECRET,
    {
      algorithm: 'HS256',
      subject: String(user.userId),
      jwtid: randomUUID(),
      expiresIn: env.JWT_REFRESH_TTL_SECONDS,
    },
  );

  return { accessToken, refreshToken };
}

function authResult(user, accessToken) {
  return {
    accessToken,
    accessTokenExpiresIn: env.JWT_ACCESS_TTL_SECONDS,
    user: publicUser(user),
  };
}

async function withConnection(task) {
  const connection = await getDatabasePool().getConnection();
  try {
    return await task(connection);
  } finally {
    await connection.close();
  }
}

async function persistRefreshToken(connection, user) {
  const tokens = issueTokens(user);
  await insertRefreshToken(connection, {
    userId: user.userId,
    tokenHash: hashToken(tokens.refreshToken),
    expiresAt: new Date(Date.now() + env.JWT_REFRESH_TTL_SECONDS * 1000),
  });
  return tokens;
}

export async function signup({ email, password, nickname }) {
  const connection = await getDatabasePool().getConnection();
  try {
    await connection.execute('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
    const passwordHash = await bcrypt.hash(password, PASSWORD_COST);
    const userId = await insertUser(connection, { email: email.toLowerCase(), passwordHash });
    await insertUserProfile(connection, { userId, nickname });
    const user = await findActiveUserById(connection, userId);
    const tokens = await persistRefreshToken(connection, user);
    await connection.commit();
    return { ...authResult(user, tokens.accessToken), refreshToken: tokens.refreshToken };
  } catch (error) {
    await connection.rollback().catch(() => {});
    if (error.errorNum === 1) {
      throw new AppError(409, 'ACCOUNT_ALREADY_EXISTS', 'Email or nickname is already in use');
    }
    throw error;
  } finally {
    await connection.close();
  }
}

export async function login({ email, password }) {
  const connection = await getDatabasePool().getConnection();
  try {
    const row = await findUserByEmail(connection, email.toLowerCase());
    const validPassword = row ? await bcrypt.compare(password, row.passwordHash) : false;
    if (!row || !validPassword || row.status !== 'ACTIVE') {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect');
    }

    const tokens = await persistRefreshToken(connection, row);
    await connection.commit();
    return { ...authResult(row, tokens.accessToken), refreshToken: tokens.refreshToken };
  } catch (error) {
    await connection.rollback().catch(() => {});
    throw error;
  } finally {
    await connection.close();
  }
}

export async function refresh(rawToken) {
  if (!rawToken) {
    throw new AppError(401, 'REFRESH_TOKEN_REQUIRED', 'Refresh token is required');
  }

  let claims;
  try {
    claims = jwt.verify(rawToken, env.JWT_REFRESH_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired');
  }
  if (typeof claims === 'string' || claims.tokenType !== 'refresh' || !claims.sub) {
    throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired');
  }

  const connection = await getDatabasePool().getConnection();
  try {
    const tokenHash = hashToken(rawToken);
    const found = await lockActiveRefreshToken(connection, { userId: String(claims.sub), tokenHash });
    if (!found) {
      throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired');
    }
    const user = await findActiveUserById(connection, String(claims.sub));
    if (!user) {
      throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired');
    }

    const revokedCount = await revokeRefreshToken(connection, {
      userId: String(claims.sub),
      tokenHash,
    });
    if (revokedCount !== 1) {
      throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired');
    }
    const tokens = issueTokens(user);
    await insertRefreshToken(connection, {
      userId: String(claims.sub),
      tokenHash: hashToken(tokens.refreshToken),
      expiresAt: new Date(Date.now() + env.JWT_REFRESH_TTL_SECONDS * 1000),
    });
    await connection.commit();
    return { ...authResult(user, tokens.accessToken), refreshToken: tokens.refreshToken };
  } catch (error) {
    await connection.rollback().catch(() => {});
    throw error;
  } finally {
    await connection.close();
  }
}

export async function logout(rawToken) {
  if (!rawToken) return;
  let claims;
  try {
    claims = jwt.verify(rawToken, env.JWT_REFRESH_SECRET, { algorithms: ['HS256'] });
  } catch {
    return;
  }
  if (typeof claims === 'string' || claims.tokenType !== 'refresh' || !claims.sub) return;

  await withConnection(async (connection) => {
    await revokeRefreshToken(connection, {
      userId: String(claims.sub),
      tokenHash: hashToken(rawToken),
    });
    await connection.commit();
  });
}
