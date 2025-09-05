import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import * as schema from './schema';

// Database connection configuration
const databaseUrl = process.env.DATABASE_URL || './bluetag_loans.db';

// Create SQLite database connection
const sqlite = new Database(databaseUrl);

// Create drizzle instance
export const db = drizzle(sqlite, { schema });

// Database connection test
export async function testConnection() {
  try {
    const result = sqlite.prepare("SELECT datetime('now') as now").get();
    console.log('Database connected successfully:', result);
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

// Run migrations
export async function runMigrations() {
  try {
    await migrate(db, { migrationsFolder: './drizzle' });
    console.log('Migrations completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}

// Close database connection
export async function closeConnection() {
  sqlite.close();
}

// Health check
export async function healthCheck() {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT 1 as health');
    client.release();
    return { status: 'healthy', timestamp: new Date().toISOString() };
  } catch (error) {
    return { status: 'unhealthy', error: error.message, timestamp: new Date().toISOString() };
  }
}
