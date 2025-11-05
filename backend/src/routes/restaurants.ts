import { Router, Request, Response } from 'express';
import { restaurantModel } from '../models/restaurant';
import { CreateRestaurantInput, UpdateRestaurantInput } from '../types';

const router = Router();

// Get all restaurants
router.get('/', (req: Request, res: Response) => {
  try {
    const restaurants = restaurantModel.getAll();
    res.json(restaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Failed to fetch restaurants' });
  }
});

// Get a random restaurant
router.get('/random', (req: Request, res: Response) => {
  try {
    const restaurant = restaurantModel.getRandom();
    if (!restaurant) {
      return res.status(404).json({ error: 'No restaurants found' });
    }
    res.json(restaurant);
  } catch (error) {
    console.error('Error fetching random restaurant:', error);
    res.status(500).json({ error: 'Failed to fetch random restaurant' });
  }
});

// Get a single restaurant by ID
router.get('/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid restaurant ID' });
    }

    const restaurant = restaurantModel.getById(id);
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ error: 'Failed to fetch restaurant' });
  }
});

// Create a new restaurant
router.post('/', (req: Request, res: Response) => {
  try {
    const data: CreateRestaurantInput = req.body;

    // Validate required fields
    if (!data.name || !data.cuisine || !data.address || data.latitude === undefined || data.longitude === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const restaurant = restaurantModel.create(data);
    res.status(201).json(restaurant);
  } catch (error) {
    console.error('Error creating restaurant:', error);
    res.status(500).json({ error: 'Failed to create restaurant' });
  }
});

// Update a restaurant
router.put('/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid restaurant ID' });
    }

    const data: UpdateRestaurantInput = { ...req.body, id };
    const restaurant = restaurantModel.update(data);

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.json(restaurant);
  } catch (error) {
    console.error('Error updating restaurant:', error);
    res.status(500).json({ error: 'Failed to update restaurant' });
  }
});

// Delete a restaurant
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid restaurant ID' });
    }

    const deleted = restaurantModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting restaurant:', error);
    res.status(500).json({ error: 'Failed to delete restaurant' });
  }
});

export default router;
