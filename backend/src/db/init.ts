import db from './database';

const initDatabase = () => {
  console.log('Initializing database...');

  // Create restaurants table
  db.exec(`
    CREATE TABLE IF NOT EXISTS restaurants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      cuisine TEXT NOT NULL,
      address TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      phone TEXT,
      website TEXT,
      price_range TEXT,
      rating REAL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('Database initialized successfully!');
};

// Run if called directly
if (require.main === module) {
  initDatabase();
  process.exit(0);
}

export default initDatabase;
