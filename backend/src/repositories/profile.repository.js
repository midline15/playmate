import oracledb from 'oracledb';

export async function findOwnProfile(connection, userId) {
  const result = await connection.execute(
    `SELECT
       TO_CHAR(U.USER_ID) AS "userId",
       U.EMAIL AS "email",
       U.ROLE AS "role",
       P.NICKNAME AS "nickname",
       P.INTRODUCTION AS "introduction",
       P.PROFILE_IMAGE_URL AS "profileImageUrl",
       P.BACKGROUND_IMAGE_URL AS "backgroundImageUrl"
     FROM USERS U
     JOIN USER_PROFILES P ON P.USER_ID = U.USER_ID
     WHERE U.USER_ID = :userId
       AND U.STATUS = 'ACTIVE'`,
    { userId },
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );

  return result.rows[0] ?? null;
}
