# Restaurant Guide App

A full-stack TypeScript application for discovering restaurants near your office. Features an interactive map, restaurant listings, and a random restaurant picker for indecisive teams!

## Features

- 🗺️ **Interactive Map** - Visualize restaurant locations relative to your office using Leaflet
- 📍 **Distance Visualization** - See how far restaurants are from your office at a glance
- 🎲 **Random Picker** - Can't decide where to go? Let the app choose for you!
- 💾 **Data-Driven** - SQLite database for easy restaurant management
- 🎨 **Modern UI** - Clean, responsive React interface
- 🔍 **Easy Navigation** - Click on map markers or list items to view details

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Leaflet & React-Leaflet for maps
- CSS3 for styling

### Backend
- Node.js with Express
- TypeScript
- SQLite with better-sqlite3
- RESTful API architecture

## Project Structure

```
restaurants/
├── backend/              # Express API server
│   ├── src/
│   │   ├── db/          # Database initialization and seeding
│   │   ├── models/      # Data models
│   │   ├── routes/      # API routes
│   │   └── index.ts     # Server entry point
│   └── package.json
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components (Map, RestaurantList)
│   │   ├── api.ts       # API client
│   │   └── App.tsx      # Main app component
│   └── package.json
└── package.json         # Root workspace config
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd restaurants
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your office location** (optional)

   Edit `backend/.env` to set your office coordinates:
   ```env
   PORT=3001
   DATABASE_PATH=./data/restaurants.db
   OFFICE_LAT=37.7749    # Your office latitude
   OFFICE_LNG=-122.4194  # Your office longitude
   ```

4. **Initialize and seed the database**
   ```bash
   cd backend
   npm run db:init
   npm run db:seed
   cd ..
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend API on http://localhost:3001
   - Frontend app on http://localhost:3000

6. **Open your browser**

   Navigate to http://localhost:3000 to view the app!

## Usage

### Viewing Restaurants

- The left sidebar shows all restaurants in a scrollable list
- Click on any restaurant card to highlight it on the map
- Click on map markers to view restaurant details in a popup

### Random Restaurant Picker

Click the "🎲 Pick Random Restaurant" button to:
- Randomly select a restaurant from your list
- Automatically highlight and zoom to it on the map
- See a visual animation on the selected restaurant card

### Managing Restaurants

#### Adding Restaurants

Use the API to add new restaurants:

```bash
curl -X POST http://localhost:3001/api/restaurants \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Restaurant",
    "cuisine": "Italian",
    "address": "123 Main St, City, State 12345",
    "latitude": 37.7749,
    "longitude": -122.4194,
    "phone": "(555) 123-4567",
    "price_range": "$$",
    "rating": 4.5,
    "description": "Great food!"
  }'
```

#### Updating Restaurants

```bash
curl -X PUT http://localhost:3001/api/restaurants/1 \
  -H "Content-Type: application/json" \
  -d '{"rating": 5.0}'
```

#### Deleting Restaurants

```bash
curl -X DELETE http://localhost:3001/api/restaurants/1
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/restaurants` | Get all restaurants |
| GET | `/api/restaurants/:id` | Get a specific restaurant |
| GET | `/api/restaurants/random` | Get a random restaurant |
| POST | `/api/restaurants` | Create a new restaurant |
| PUT | `/api/restaurants/:id` | Update a restaurant |
| DELETE | `/api/restaurants/:id` | Delete a restaurant |
| GET | `/api/config` | Get app configuration (office location) |
| GET | `/api/health` | Health check endpoint |

## Development

### Running Backend Only

```bash
cd backend
npm run dev
```

### Running Frontend Only

```bash
cd frontend
npm run dev
```

### Building for Production

```bash
# Build everything
npm run build

# Start production server
npm start
```

## Customization

### Changing the Office Location

1. Update `OFFICE_LAT` and `OFFICE_LNG` in `backend/.env`
2. Restart the backend server
3. Update your restaurant data with locations near your new office

### Finding Coordinates

To find latitude and longitude for addresses:
- Use [Google Maps](https://maps.google.com) - right-click on a location and select the coordinates
- Use [LatLong.net](https://www.latlong.net)
- Use geocoding APIs for bulk conversions

### Styling

The app uses plain CSS in `frontend/src/App.css`. Customize colors, fonts, and layout to match your preferences.

## Database Schema

### Restaurants Table

```sql
CREATE TABLE restaurants (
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
```

## Troubleshooting

### Map not displaying

- Check browser console for errors
- Ensure Leaflet CSS is loaded (check `frontend/index.html`)
- Verify coordinates are valid (latitude: -90 to 90, longitude: -180 to 180)

### No restaurants showing

- Run the seed script: `npm run db:seed` from the backend directory
- Check that the backend server is running on port 3001
- Verify the database file exists at `backend/data/restaurants.db`

### API errors

- Check that the backend server is running
- Verify the proxy configuration in `frontend/vite.config.ts`
- Check backend logs for error messages

## Future Enhancements

Some ideas for extending this app:

- 🔐 Add user authentication
- ⭐ Allow users to rate and review restaurants
- 📸 Add photo uploads
- 🔍 Add search and filtering (by cuisine, price, rating)
- 📱 Make it mobile-responsive
- 🌐 Add driving/walking directions
- 📊 Track visit history and favorites
- 🎯 Add dietary restrictions filtering
- 💬 Add comments and notes

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
