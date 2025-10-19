import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';

// Use in-memory database only when explicitly requested
const useMemoryDB = process.env.USE_MEMORY_DB === 'true';

let db: Database.Database;

if (useMemoryDB) {
  console.log('Using in-memory SQLite database');
  db = new Database(':memory:');
} else {
  try {
    // Allow overriding database file path via env
    const configuredDbFile = process.env.DATABASE_FILE || process.env.DATABASE_PATH;
    const dbPath = configuredDbFile
      ? (path.isAbsolute(configuredDbFile) ? configuredDbFile : path.join(process.cwd(), configuredDbFile))
      : path.join(process.cwd(), 'database.sqlite');
    // Ensure directory exists
    const dbDir = path.dirname(dbPath);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    db = new Database(dbPath);
    console.log('Using file-based SQLite database:', dbPath);
  } catch (error) {
    console.log('Failed to create file database, falling back to memory database');
    db = new Database(':memory:');
  }
}

// Initialize database tables
export function initDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      role TEXT DEFAULT 'ADMIN',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Products table
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      shortDescription TEXT,
      price REAL NOT NULL,
      category TEXT NOT NULL,
      subcategory TEXT,
      material TEXT,
      width TEXT,
      weight TEXT,
      colors TEXT,
      sizes TEXT,
      inStock BOOLEAN DEFAULT 1,
      featured BOOLEAN DEFAULT 0,
      specs TEXT,
      image TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Categories table
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('Database initialized successfully');
}

// User operations
export const User = {
  findOne(query: { username?: string; id?: number }) {
    if (query.username) {
      const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
      return stmt.get(query.username);
    }
    if (query.id) {
      const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
      return stmt.get(query.id);
    }
    return null;
  },

  create(data: { username: string; passwordHash: string; role?: string }) {
    const stmt = db.prepare(`
      INSERT INTO users (username, passwordHash, role) 
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(data.username, data.passwordHash, data.role || 'ADMIN');
    return { id: result.lastInsertRowid, ...data };
  },

  countDocuments(query: { role?: string }) {
    if (query.role) {
      const stmt = db.prepare('SELECT COUNT(*) as count FROM users WHERE role = ?');
      const result = stmt.get(query.role);
      return (result as any).count;
    }
    const stmt = db.prepare('SELECT COUNT(*) as count FROM users');
    const result = stmt.get();
    return (result as any).count;
  }
};

// Product operations
export const Product = {
  find(query: any = {}) {
    let sql = 'SELECT * FROM products';
    const conditions = [];
    const params = [];

    if (query.category && query.category !== 'همه') {
      conditions.push('category = ?');
      params.push(query.category);
    }
    if (query.subcategory) {
      conditions.push('subcategory = ?');
      params.push(query.subcategory);
    }
    if (query.inStock !== undefined) {
      conditions.push('inStock = ?');
      params.push(query.inStock ? 1 : 0);
    }
    if (query.featured !== undefined) {
      conditions.push('featured = ?');
      params.push(query.featured ? 1 : 0);
    }
    if (query.search) {
      conditions.push('(name LIKE ? OR description LIKE ?)');
      params.push(`%${query.search}%`, `%${query.search}%`);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    // Add sorting
    const sortBy = query.sortBy || 'createdAt';
    const sortOrder = query.sortOrder || 'desc';
    sql += ` ORDER BY ${sortBy} ${sortOrder.toUpperCase()}`;

    // Add pagination
    if (query.limit) {
      sql += ` LIMIT ${query.limit}`;
      if (query.page) {
        const offset = (query.page - 1) * query.limit;
        sql += ` OFFSET ${offset}`;
      }
    }

    const stmt = db.prepare(sql);
    return stmt.all(...params);
  },

  findById(id: number) {
    const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
    return stmt.get(id);
  },

  create(data: any) {
    const stmt = db.prepare(`
      INSERT INTO products (name, description, shortDescription, price, category, subcategory, material, width, weight, colors, sizes, inStock, featured, specs, image)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      data.name,
      data.description,
      data.shortDescription,
      data.price,
      data.category,
      data.subcategory,
      data.material,
      data.width,
      data.weight,
      data.colors,
      data.sizes,
      data.inStock ? 1 : 0,
      data.featured ? 1 : 0,
      data.specs,
      data.image
    );
    return { id: result.lastInsertRowid, ...data };
  },

  findByIdAndUpdate(id: number, data: any) {
    const stmt = db.prepare(`
      UPDATE products SET 
        name = ?, description = ?, shortDescription = ?, price = ?, category = ?, subcategory = ?, 
        material = ?, width = ?, weight = ?, colors = ?, sizes = ?, inStock = ?, featured = ?, 
        specs = ?, image = ?, updatedAt = CURRENT_TIMESTAMP
      WHERE id = ?
    `);
    stmt.run(
      data.name,
      data.description,
      data.shortDescription,
      data.price,
      data.category,
      data.subcategory,
      data.material,
      data.width,
      data.weight,
      data.colors,
      data.sizes,
      data.inStock ? 1 : 0,
      data.featured ? 1 : 0,
      data.specs,
      data.image,
      id
    );
    return this.findById(id);
  },

  findByIdAndDelete(id: number) {
    const stmt = db.prepare('DELETE FROM products WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  },

  countDocuments(query: any = {}) {
    let sql = 'SELECT COUNT(*) as count FROM products';
    const conditions = [];
    const params = [];

    if (query.category && query.category !== 'همه') {
      conditions.push('category = ?');
      params.push(query.category);
    }
    if (query.subcategory) {
      conditions.push('subcategory = ?');
      params.push(query.subcategory);
    }
    if (query.inStock !== undefined) {
      conditions.push('inStock = ?');
      params.push(query.inStock ? 1 : 0);
    }
    if (query.featured !== undefined) {
      conditions.push('featured = ?');
      params.push(query.featured ? 1 : 0);
    }
    if (query.search) {
      conditions.push('(name LIKE ? OR description LIKE ?)');
      params.push(`%${query.search}%`, `%${query.search}%`);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    const stmt = db.prepare(sql);
    const result = stmt.get(...params);
    return (result as any).count;
  }
};

// Category operations
export const Category = {
  find() {
    const stmt = db.prepare('SELECT * FROM categories ORDER BY name');
    return stmt.all();
  },

  create(data: { name: string; description?: string }) {
    const stmt = db.prepare('INSERT INTO categories (name, description) VALUES (?, ?)');
    const result = stmt.run(data.name, data.description);
    return { id: result.lastInsertRowid, ...data };
  },

  findByIdAndUpdate(id: number, data: any) {
    const stmt = db.prepare('UPDATE categories SET name = ?, description = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?');
    stmt.run(data.name, data.description, id);
    return this.findById(id);
  },

  findById(id: number) {
    const stmt = db.prepare('SELECT * FROM categories WHERE id = ?');
    return stmt.get(id);
  },

  findByIdAndDelete(id: number) {
    const stmt = db.prepare('DELETE FROM categories WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
};

// Initialize database on import
initDatabase();

export default db;
