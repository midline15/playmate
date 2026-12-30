import oracledb from 'oracledb';

const USER_SELECT = `
  SELECT
    TO_CHAR(U.USER_ID) AS "userId",
    U.EMAIL AS "email",
    U.PASSWORD_HASH AS "passwordHash",
    U.ROLE AS "role",
    U.STATUS AS "status",
    P.NICKNAME AS "nickname",
    P.INTRODUCTION AS "introduction",
    P.PROFILE_IMAGE_URL AS "profileImageUrl"
  FROM USERS U
  JOIN USER_PROFILES P ON P.USER_ID = U.USER_ID
`;

export async function findUserByEmail(connection, email) {
  const result = await connection.execute(
    `${USER_SELECT} WHERE U.EMAIL = :email`,
    { email },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );

  return result.rows[0] ?? null;
}

export async function findActiveUserById(connection, userId) {
  const result = await connection.execute(
    `${USER_SELECT} WHERE U.USER_ID = :userId AND U.STATUS = 'ACTIVE'`,
    { userId },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );

  return result.rows[0] ?? null;
}

export async function insertUser(connection, { email, passwordHash }) {
  await connection.execute(
    `INSERT INTO USERS (EMAIL, PASSWORD_HASH)
     VALUES (:email, :passwordHash)`,
    { email, passwordHash },
  );

  const result = await connection.execute(
    'SELECT TO_CHAR(USER_ID) AS "userId" FROM USERS WHERE EMAIL = :email',
    { email },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );

  return result.rows[0].userId;
}

export async function insertUserProfile(connection, { userId, nickname }) {
  await connection.execute(
    `INSERT INTO USER_PROFILES (USER_ID, NICKNAME)
     VALUES (:userId, :nickname)`,
    { userId, nickname },
  );
}

export async function insertRefreshToken(connection, { userId, tokenHash, expiresAt }) {
  await connection.execute(
    `INSERT INTO REFRESH_TOKENS (USER_ID, TOKEN_HASH, EXPIRES_AT)
     VALUES (:userId, :tokenHash, :expiresAt)`,
    {
      userId,
      tokenHash,
      expiresAt: { val: expiresAt, type: oracledb.DB_TYPE_TIMESTAMP },
    },
  );
}

export async function lockActiveRefreshToken(connection, { userId, tokenHash }) {
  const result = await connection.execute(
    `SELECT REFRESH_TOKEN_ID
       FROM REFRESH_TOKENS
      WHERE USER_ID = :userId
        AND TOKEN_HASH = :tokenHash
        AND REVOKED_AT IS NULL
        AND EXPIRES_AT > SYSTIMESTAMP
      FOR UPDATE`,
    { userId, tokenHash },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );

  return result.rows.length > 0;
}

export async function revokeRefreshToken(connection, { userId, tokenHash }) {
  const result = await connection.execute(
    `UPDATE REFRESH_TOKENS
        SET REVOKED_AT = SYSTIMESTAMP
      WHERE USER_ID = :userId
        AND TOKEN_HASH = :tokenHash
        AND REVOKED_AT IS NULL`,
    { userId, tokenHash },
  );

  return result.rowsAffected;
}

export async function updateNickname(connection, { userId, nickname }) {
  const result = await connection.execute(
    `UPDATE USER_PROFILES
        SET NICKNAME = :nickname,
            UPDATED_AT = SYSTIMESTAMP
      WHERE USER_ID = :userId`,
    { userId, nickname },
  );

  return result.rowsAffected;
}

export async function updateIntroduction(connection, { userId, introduction }) {
  const result = await connection.execute(
    `UPDATE USER_PROFILES
        SET INTRODUCTION = :introduction,
            UPDATED_AT = SYSTIMESTAMP
      WHERE USER_ID = :userId`,
    {
      userId,
      introduction: { val: introduction, type: oracledb.DB_TYPE_VARCHAR },
    },
  );

  return result.rowsAffected;
}
