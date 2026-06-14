import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { config } from '../../config';
import { logger } from '../../shared/logger';


const pool = new Pool({
    connectionString: config.database.database_url,
});

pool.on("error", (err) => logger.error(`Database pool error: ${err.message}`));

export const db = drizzle(pool);

export async function connectDatabase(): Promise<void> {
  try {
    await pool.query("SELECT 1");
    logger.info("Database connected");
  } catch (err) {
    logger.error(`Database connection failed: ${err}`);
    process.exit(1);
  }
};

export async function closeDatabase(): Promise<void> {
  await pool.end();
};