import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(process.cwd(), 'data', 'manage-it.db');

let db: Database.Database | null = null;

export function getDatabase() {
  if (!db) {
    try {
      const dataDir = path.dirname(DB_PATH);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      db = new Database(DB_PATH);
      initializeDatabase();
    } catch (error) {
      console.error('Database connection failed:', error);
      throw error;
    }
  }
  return db;
}

function initializeDatabase() {
  if (!db) return;

  db.exec(`
    CREATE TABLE IF NOT EXISTS weight_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL UNIQUE,
      weight REAL NOT NULL,
      note TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      muscle_group TEXT NOT NULL,
      icon TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS workouts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS workout_sets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      workout_id INTEGER NOT NULL,
      exercise_id INTEGER NOT NULL,
      sets INTEGER NOT NULL,
      reps INTEGER NOT NULL,
      weight REAL NOT NULL,
      rpe INTEGER,
      FOREIGN KEY (workout_id) REFERENCES workouts (id),
      FOREIGN KEY (exercise_id) REFERENCES exercises (id)
    );

    CREATE TABLE IF NOT EXISTS income_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      source TEXT NOT NULL,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS envelopes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      allocated REAL NOT NULL DEFAULT 0,
      spent REAL NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      envelope_id INTEGER NOT NULL,
      description TEXT NOT NULL,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (envelope_id) REFERENCES envelopes (id)
    );
  `);
}

export type WeightEntry = {
  id: number;
  date: string;
  weight: number;
  note?: string;
  created_at: string;
};

export type Exercise = {
  id: number;
  name: string;
  muscle_group: string;
  icon?: string;
  created_at: string;
};

export type Workout = {
  id: number;
  date: string;
  notes?: string;
  created_at: string;
};

export type WorkoutSet = {
  id: number;
  workout_id: number;
  exercise_id: number;
  sets: number;
  reps: number;
  weight: number;
  rpe?: number;
};

export type IncomeEntry = {
  id: number;
  amount: number;
  source: string;
  date: string;
  created_at: string;
};

export type Envelope = {
  id: number;
  name: string;
  allocated: number;
  spent: number;
  created_at: string;
};

export type Expense = {
  id: number;
  amount: number;
  envelope_id: number;
  description: string;
  date: string;
  created_at: string;
};