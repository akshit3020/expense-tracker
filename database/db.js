import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("expense_tracker.db");

export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT,
      time TEXT NOT NULL
    );
  `);
};