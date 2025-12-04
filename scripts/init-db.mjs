// This script is used to initialize the database and create the necessary tables.
// It is intended to be run from the command line, e.g., `node scripts/init-db.mjs`

import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

// Note: We are creating a new, separate connection here for the script
// to avoid any issues with module resolution or paths when running from the CLI.
const dbPath = path.resolve(process.cwd(), 'family-hub.db');
const db = new Database(dbPath);

console.log(`Connected to database at ${dbPath}`);

const createTablesSQL = `
-- Drop tables if they exist to ensure a clean setup
DROP TABLE IF EXISTS habit_entries;
DROP TABLE IF EXISTS habits;
DROP TABLE IF EXISTS todos;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS users;

-- Create the users table
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    avatar_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create the posts table
CREATE TABLE posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    content TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Create the comments table
CREATE TABLE comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts (id),
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Create the todos table
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER, -- Can be null if it's a shared family task
    task TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT 0,
    due_date DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Create the habits table
CREATE TABLE habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    target_frequency TEXT, -- e.g., 'daily', 'weekly'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Create the habit_entries table to log habit completion
CREATE TABLE habit_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habit_id INTEGER NOT NULL,
    entry_date DATE NOT NULL,
    notes TEXT,
    FOREIGN KEY (habit_id) REFERENCES habits (id)
);
`;

try {
  console.log('Executing CREATE TABLE statements...');
  db.exec(createTablesSQL);
  console.log('Database tables created successfully.');

  // Now, seed the database with a test user
  console.log('Seeding database with a test user...');
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync('password', salt);
  const insertUserStmt = db.prepare(
    'INSERT INTO users (name, username, password_hash) VALUES (?, ?, ?)'
  );
  insertUserStmt.run('Darryl Erby', 'darry', hash);
  console.log('Test user "darry" with password "password" created successfully.');

} catch (err) {
  console.error('Error initializing database:', err);
} finally {
  db.close();
  console.log('Database connection closed.');
}
