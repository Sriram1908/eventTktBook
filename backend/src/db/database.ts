import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

export type SqliteDb = Database.Database;

const DEFAULT_SCHEMA_PATH = path.resolve(__dirname, 'schema.sql');
const DEFAULT_DB_PATH = path.resolve(__dirname, '../data/event_booking.db');

export function createDatabase(
  dbPath: string = DEFAULT_DB_PATH,
  schemaPath: string = DEFAULT_SCHEMA_PATH
): SqliteDb {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma('foreign_keys = ON');

  if (dbPath !== ':memory:') {
    db.pragma('journal_mode = WAL');
  }

  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schemaSql);

  return db;
}