import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

let cachedDb: Database.Database | null = null;
let cachedDbPath: string | null = null;

const BASE_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE,
  name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'member',
  avatar_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  content TEXT,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  user_id INTEGER,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts (id),
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  member_slug TEXT DEFAULT 'family',
  task TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT 0,
  xp_value INTEGER DEFAULT 10,
  due_date DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS habits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  member_slug TEXT DEFAULT 'family',
  name TEXT NOT NULL,
  category TEXT DEFAULT 'daily',
  target_frequency TEXT DEFAULT 'daily',
  xp_value INTEGER DEFAULT 15,
  sort_order INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS habit_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  habit_id INTEGER NOT NULL,
  entry_date DATE NOT NULL,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (habit_id) REFERENCES habits (id),
  UNIQUE (habit_id, entry_date)
);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_slug TEXT DEFAULT 'family',
  title TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_time TEXT,
  color TEXT DEFAULT 'blue',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pokemon_profiles (
  member_slug TEXT PRIMARY KEY,
  buddy_id INTEGER NOT NULL,
  buddy_name TEXT NOT NULL,
  buddy_level INTEGER DEFAULT 1,
  xp INTEGER DEFAULT 0,
  coins INTEGER DEFAULT 0,
  unlocked_ids_json TEXT DEFAULT '[]',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feed_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source TEXT NOT NULL,
  member_slug TEXT DEFAULT 'family',
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  cyd_headline TEXT,
  url TEXT,
  feed_date DATE NOT NULL,
  raw_json TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cyd_banners (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  message TEXT NOT NULL,
  sender TEXT DEFAULT 'dad',
  active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

function ensureColumn(
  database: Database.Database,
  table: string,
  column: string,
  definition: string
): void {
  const cols = database.prepare(`PRAGMA table_info(${table})`).all() as Array<{ name: string }>;
  if (!cols.some((c) => c.name === column)) {
    database.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

function seedDefaults(database: Database.Database): void {
  const userCount = (database.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number }).count;
  if (userCount === 0) {
    const hash = bcrypt.hashSync('erbyhub', 8);
    const insertUser = database.prepare(
      'INSERT OR IGNORE INTO users (slug, name, username, password_hash, role) VALUES (?, ?, ?, ?, ?)'
    );
    insertUser.run('dad', 'Dad', 'dad', hash, 'admin');
    insertUser.run('isaac', 'Isaac', 'isaac', hash, 'kid');
    insertUser.run('nigel', 'Nigel', 'nigel', hash, 'kid');
    insertUser.run('family', 'Erby Family', 'family', hash, 'shared');
  }

  const pokeCount = (
    database.prepare('SELECT COUNT(*) as count FROM pokemon_profiles').get() as { count: number }
  ).count;
  if (pokeCount === 0) {
    const insertPoke = database.prepare(
      `INSERT OR IGNORE INTO pokemon_profiles (member_slug, buddy_id, buddy_name, buddy_level, xp, coins, unlocked_ids_json)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    insertPoke.run('isaac', 25, 'Pikachu', 5, 45, 20, JSON.stringify([25, 1, 4, 7]));
    insertPoke.run('nigel', 448, 'Lucario', 7, 70, 35, JSON.stringify([448, 6, 94, 150]));
  }

  const habitCount = (database.prepare('SELECT COUNT(*) as count FROM habits').get() as { count: number }).count;
  if (habitCount === 0) {
    const insertHabit = database.prepare(
      'INSERT INTO habits (user_id, member_slug, name, category, xp_value, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
    );
    insertHabit.run(2, 'isaac', 'Brush Teeth & Aligners', 'health', 15, 1);
    insertHabit.run(2, 'isaac', '20 Min Reading', 'learning', 20, 2);
    insertHabit.run(2, 'isaac', 'Pick Up Room', 'chore', 15, 3);
    insertHabit.run(3, 'nigel', 'Math / Coding Practice', 'learning', 25, 1);
    insertHabit.run(3, 'nigel', 'Brush Teeth', 'health', 15, 2);
    insertHabit.run(3, 'nigel', 'Help Clear Table', 'chore', 15, 3);
  }
}

/**
 * Initializes schema, runs additive migrations, and seeds defaults if empty.
 */
export function ensureSchema(database: Database.Database): void {
  database.pragma('journal_mode = WAL');
  database.pragma('foreign_keys = ON');
  database.exec(BASE_SCHEMA_SQL);

  ensureColumn(database, 'users', 'slug', 'TEXT');
  ensureColumn(database, 'users', 'role', "TEXT DEFAULT 'member'");
  ensureColumn(database, 'habits', 'member_slug', "TEXT DEFAULT 'family'");
  ensureColumn(database, 'habits', 'category', "TEXT DEFAULT 'daily'");
  ensureColumn(database, 'habits', 'xp_value', 'INTEGER DEFAULT 15');
  ensureColumn(database, 'habits', 'sort_order', 'INTEGER DEFAULT 0');
  ensureColumn(database, 'habits', 'active', 'BOOLEAN DEFAULT 1');
  ensureColumn(database, 'todos', 'member_slug', "TEXT DEFAULT 'family'");
  ensureColumn(database, 'todos', 'xp_value', 'INTEGER DEFAULT 10');

  seedDefaults(database);
}

/**
 * Returns the active SQLite database instance (respecting FAMILY_HUB_DB_PATH for test isolation).
 */
export function getDb(): Database.Database {
  const targetPath = process.env.FAMILY_HUB_DB_PATH
    ? path.resolve(process.env.FAMILY_HUB_DB_PATH)
    : path.resolve(process.cwd(), 'family-hub.db');

  if (cachedDb && cachedDbPath === targetPath) {
    return cachedDb;
  }

  if (cachedDb) {
    cachedDb.close();
  }

  cachedDb = new Database(targetPath);
  cachedDbPath = targetPath;
  ensureSchema(cachedDb);
  return cachedDb;
}

/**
 * Closes the cached database connection (useful in test teardown).
 */
export function closeDb(): void {
  if (cachedDb) {
    cachedDb.close();
    cachedDb = null;
    cachedDbPath = null;
  }
}

// Backward-compatible named export for existing routes
export const db = new Proxy({} as Database.Database, {
  get(_target, prop) {
    const instance = getDb();
    const value = Reflect.get(instance, prop, instance);
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});
