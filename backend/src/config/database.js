import oracledb from 'oracledb';
import { env } from './env.js';

let pool;

export async function initializeDatabasePool() {
  if (pool) {
    return pool;
  }

  const createdPool = await oracledb.createPool({
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    connectString: env.DB_CONNECT_STRING,
    poolMin: env.DB_POOL_MIN,
    poolMax: env.DB_POOL_MAX,
    poolIncrement: env.DB_POOL_INCREMENT,
  });

  let connection;

  try {
    connection = await createdPool.getConnection();
    await connection.close();
    pool = createdPool;
    return pool;
  } catch (error) {
    if (connection) {
      await connection.close().catch(() => {});
    }
    await createdPool.close(0).catch(() => {});
    throw error;
  }
}

export function getDatabasePool() {
  if (!pool) {
    throw new Error('Oracle connection pool has not been initialized');
  }

  return pool;
}

export async function closeDatabasePool() {
  if (pool) {
    await pool.close(10);
    pool = undefined;
  }
}
