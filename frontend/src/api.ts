import { Restaurant, OfficeConfig } from './types';

const API_BASE = '/api';

export const api = {
  async getRestaurants(): Promise<Restaurant[]> {
    const response = await fetch(`${API_BASE}/restaurants`);
    if (!response.ok) throw new Error('Failed to fetch restaurants');
    return response.json();
  },

  async getRestaurant(id: number): Promise<Restaurant> {
    const response = await fetch(`${API_BASE}/restaurants/${id}`);
    if (!response.ok) throw new Error('Failed to fetch restaurant');
    return response.json();
  },

  async getRandomRestaurant(): Promise<Restaurant> {
    const response = await fetch(`${API_BASE}/restaurants/random`);
    if (!response.ok) throw new Error('Failed to fetch random restaurant');
    return response.json();
  },

  async getConfig(): Promise<{ office: OfficeConfig }> {
    const response = await fetch(`${API_BASE}/config`);
    if (!response.ok) throw new Error('Failed to fetch config');
    return response.json();
  }
};
