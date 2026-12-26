import * as SQLite from 'expo-sqlite';

// One SQL string per migration. Append new ones, never edit one that has already run on a device.
const MIGRATIONS: string[] = [
  `
  CREATE TABLE holds (
    id INTEGER PRIMARY KEY,
    x  INTEGER NOT NULL,
    y  INTEGER NOT NULL,
    UNIQUE (x, y)
  );

  CREATE TABLE climbs (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    grade      TEXT NOT NULL,
    setter     TEXT,
    created_at INTEGER NOT NULL,
    holds_json TEXT NOT NULL
  );
  `,
];

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) dbPromise = init();
  return dbPromise;
}

async function init(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync('climbs.db');
  await db.execAsync('PRAGMA journal_mode = WAL;');

  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const current = row?.user_version ?? 0;

  for (let v = current; v < MIGRATIONS.length; v++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[v]);
      await db.execAsync(`PRAGMA user_version = ${v + 1}`);
    });
  }
  return db;
}