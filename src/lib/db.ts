import Database from 'better-sqlite3';
import path from 'path';

// Define the path to the database file.
// It will be created in the root of the project directory.
const dbPath = path.resolve(process.cwd(), 'family-hub.db');

// Create a new database instance, and export it for use in other files.
// The `verbose: console.log` option is useful for debugging during development,
// as it logs every SQL statement executed.
export const db = new Database(dbPath, { verbose: console.log });

console.log(`Database connected at ${dbPath}`);
