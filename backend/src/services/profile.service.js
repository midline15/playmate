import { getDatabasePool } from '../config/database.js';
import { findOwnProfile } from '../repositories/profile.repository.js';
import { updateIntroduction, updateNickname } from '../repositories/auth.repository.js';
import { AppError } from '../utils/app-error.js';

export async function getMyProfile(userId) {
  const connection = await getDatabasePool().getConnection();
  try {
    const profile = await findOwnProfile(connection, userId);
    if (!profile) throw new AppError(404, 'USER_NOT_FOUND', 'User profile was not found');
    return profile;
  } finally {
    await connection.close();
  }
}

export async function updateMyProfile(userId, changes) {
  const connection = await getDatabasePool().getConnection();
  try {
    if (Object.hasOwn(changes, 'nickname')) {
      await updateNickname(connection, { userId, nickname: changes.nickname });
    }
    if (Object.hasOwn(changes, 'introduction')) {
      await updateIntroduction(connection, { userId, introduction: changes.introduction });
    }
    await connection.commit();
    const profile = await findOwnProfile(connection, userId);
    if (!profile) throw new AppError(404, 'USER_NOT_FOUND', 'User profile was not found');
    return profile;
  } catch (error) {
    await connection.rollback().catch(() => {});
    if (error.errorNum === 1) {
      throw new AppError(409, 'NICKNAME_ALREADY_IN_USE', 'Nickname is already in use');
    }
    throw error;
  } finally {
    await connection.close();
  }
}
