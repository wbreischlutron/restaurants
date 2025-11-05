import db from '../db/database';
import { Restaurant, CreateRestaurantInput, UpdateRestaurantInput } from '../types';

export const restaurantModel = {
  // Get all restaurants
  getAll(): Restaurant[] {
    const stmt = db.prepare('SELECT * FROM restaurants ORDER BY name');
    return stmt.all() as Restaurant[];
  },

  // Get a single restaurant by ID
  getById(id: number): Restaurant | undefined {
    const stmt = db.prepare('SELECT * FROM restaurants WHERE id = ?');
    return stmt.get(id) as Restaurant | undefined;
  },

  // Get a random restaurant
  getRandom(): Restaurant | undefined {
    const stmt = db.prepare('SELECT * FROM restaurants ORDER BY RANDOM() LIMIT 1');
    return stmt.get() as Restaurant | undefined;
  },

  // Create a new restaurant
  create(data: CreateRestaurantInput): Restaurant {
    const stmt = db.prepare(`
      INSERT INTO restaurants (name, cuisine, address, latitude, longitude, phone, website, price_range, rating, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      data.name,
      data.cuisine,
      data.address,
      data.latitude,
      data.longitude,
      data.phone || null,
      data.website || null,
      data.price_range || null,
      data.rating || null,
      data.description || null
    );

    return this.getById(result.lastInsertRowid as number)!;
  },

  // Update a restaurant
  update(data: UpdateRestaurantInput): Restaurant | undefined {
    const existing = this.getById(data.id);
    if (!existing) return undefined;

    const updates: string[] = [];
    const values: any[] = [];

    if (data.name !== undefined) {
      updates.push('name = ?');
      values.push(data.name);
    }
    if (data.cuisine !== undefined) {
      updates.push('cuisine = ?');
      values.push(data.cuisine);
    }
    if (data.address !== undefined) {
      updates.push('address = ?');
      values.push(data.address);
    }
    if (data.latitude !== undefined) {
      updates.push('latitude = ?');
      values.push(data.latitude);
    }
    if (data.longitude !== undefined) {
      updates.push('longitude = ?');
      values.push(data.longitude);
    }
    if (data.phone !== undefined) {
      updates.push('phone = ?');
      values.push(data.phone);
    }
    if (data.website !== undefined) {
      updates.push('website = ?');
      values.push(data.website);
    }
    if (data.price_range !== undefined) {
      updates.push('price_range = ?');
      values.push(data.price_range);
    }
    if (data.rating !== undefined) {
      updates.push('rating = ?');
      values.push(data.rating);
    }
    if (data.description !== undefined) {
      updates.push('description = ?');
      values.push(data.description);
    }

    if (updates.length === 0) return existing;

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(data.id);

    const stmt = db.prepare(`
      UPDATE restaurants
      SET ${updates.join(', ')}
      WHERE id = ?
    `);

    stmt.run(...values);
    return this.getById(data.id);
  },

  // Delete a restaurant
  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM restaurants WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
};
