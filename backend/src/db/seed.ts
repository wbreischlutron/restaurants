import { restaurantModel } from '../models/restaurant';
import { CreateRestaurantInput } from '../types';

// Sample restaurants near San Francisco (default office location)
// You can customize these or change the office location in .env
const sampleRestaurants: CreateRestaurantInput[] = [
  {
    name: "Tony's Pizza Napoletana",
    cuisine: "Italian",
    address: "1570 Stockton St, San Francisco, CA 94133",
    latitude: 37.8008,
    longitude: -122.4104,
    phone: "(415) 835-9888",
    price_range: "$$",
    rating: 4.5,
    description: "Award-winning pizza with authentic Neapolitan style"
  },
  {
    name: "House of Nanking",
    cuisine: "Chinese",
    address: "919 Kearny St, San Francisco, CA 94133",
    latitude: 37.7980,
    longitude: -122.4066,
    phone: "(415) 421-1429",
    price_range: "$",
    rating: 4.2,
    description: "Popular spot for innovative Chinese cuisine"
  },
  {
    name: "Tartine Bakery",
    cuisine: "Bakery/Cafe",
    address: "600 Guerrero St, San Francisco, CA 94110",
    latitude: 37.7613,
    longitude: -122.4241,
    phone: "(415) 487-2600",
    price_range: "$$",
    rating: 4.4,
    description: "Famous bakery with incredible bread and pastries"
  },
  {
    name: "Mission Chinese Food",
    cuisine: "Chinese/Fusion",
    address: "2234 Mission St, San Francisco, CA 94110",
    latitude: 37.7592,
    longitude: -122.4190,
    phone: "(415) 863-2800",
    price_range: "$$",
    rating: 4.1,
    description: "Creative Chinese-American fusion cuisine"
  },
  {
    name: "Zuni Café",
    cuisine: "Mediterranean",
    address: "1658 Market St, San Francisco, CA 94102",
    latitude: 37.7724,
    longitude: -122.4216,
    phone: "(415) 552-2522",
    price_range: "$$$",
    rating: 4.3,
    description: "Iconic restaurant known for roasted chicken"
  },
  {
    name: "Burma Superstar",
    cuisine: "Burmese",
    address: "309 Clement St, San Francisco, CA 94118",
    latitude: 37.7828,
    longitude: -122.4619,
    phone: "(415) 387-2147",
    price_range: "$$",
    rating: 4.4,
    description: "Popular Burmese restaurant with tea leaf salad"
  },
  {
    name: "La Taqueria",
    cuisine: "Mexican",
    address: "2889 Mission St, San Francisco, CA 94110",
    latitude: 37.7516,
    longitude: -122.4182,
    phone: "(415) 285-7117",
    price_range: "$",
    rating: 4.6,
    description: "Best burritos and tacos in the Mission"
  },
  {
    name: "Kokkari Estiatorio",
    cuisine: "Greek",
    address: "200 Jackson St, San Francisco, CA 94111",
    latitude: 37.7963,
    longitude: -122.4000,
    phone: "(415) 981-0983",
    price_range: "$$$",
    rating: 4.5,
    description: "Upscale Greek restaurant with rustic ambiance"
  },
  {
    name: "Flour + Water",
    cuisine: "Italian",
    address: "2401 Harrison St, San Francisco, CA 94110",
    latitude: 37.7585,
    longitude: -122.4129,
    phone: "(415) 826-7000",
    price_range: "$$$",
    rating: 4.4,
    description: "Fresh pasta and wood-fired pizza"
  },
  {
    name: "Swan Oyster Depot",
    cuisine: "Seafood",
    address: "1517 Polk St, San Francisco, CA 94109",
    latitude: 37.7909,
    longitude: -122.4208,
    phone: "(415) 673-1101",
    price_range: "$$",
    rating: 4.6,
    description: "Classic seafood counter, cash only"
  },
  {
    name: "The Slanted Door",
    cuisine: "Vietnamese",
    address: "1 Ferry Building, San Francisco, CA 94111",
    latitude: 37.7955,
    longitude: -122.3937,
    phone: "(415) 861-8032",
    price_range: "$$$",
    rating: 4.3,
    description: "Modern Vietnamese with waterfront views"
  },
  {
    name: "Brenda's French Soul Food",
    cuisine: "Creole/Soul Food",
    address: "652 Polk St, San Francisco, CA 94102",
    latitude: 37.7821,
    longitude: -122.4182,
    phone: "(415) 345-8100",
    price_range: "$$",
    rating: 4.3,
    description: "New Orleans-style comfort food and beignets"
  }
];

const seedDatabase = () => {
  console.log('Seeding database with sample restaurants...');

  // Check if database already has data
  const existing = restaurantModel.getAll();
  if (existing.length > 0) {
    console.log(`Database already has ${existing.length} restaurants. Skipping seed.`);
    console.log('To re-seed, delete the database file and run this script again.');
    return;
  }

  // Add sample restaurants
  let count = 0;
  for (const restaurant of sampleRestaurants) {
    try {
      restaurantModel.create(restaurant);
      count++;
      console.log(`✓ Added: ${restaurant.name}`);
    } catch (error) {
      console.error(`✗ Failed to add ${restaurant.name}:`, error);
    }
  }

  console.log(`\nSuccessfully seeded ${count} restaurants!`);
};

// Run if called directly
if (require.main === module) {
  seedDatabase();
  process.exit(0);
}

export default seedDatabase;
