export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  address: string;
  latitude: number;
  longitude: number;
  phone?: string;
  website?: string;
  price_range?: string;
  rating?: number;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface OfficeConfig {
  latitude: number;
  longitude: number;
}
