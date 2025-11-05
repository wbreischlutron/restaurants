import { useState, useEffect } from 'react';
import { Map } from './components/Map';
import { RestaurantList } from './components/RestaurantList';
import { api } from './api';
import { Restaurant, OfficeConfig } from './types';
import './App.css';

function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [office, setOffice] = useState<OfficeConfig>({ latitude: 37.7749, longitude: -122.4194 });
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [highlightedRestaurant, setHighlightedRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [restaurantsData, configData] = await Promise.all([
        api.getRestaurants(),
        api.getConfig()
      ]);

      setRestaurants(restaurantsData);
      setOffice(configData.office);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomize = async () => {
    try {
      const randomRestaurant = await api.getRandomRestaurant();
      setSelectedRestaurant(randomRestaurant);
      setHighlightedRestaurant(randomRestaurant);

      // Remove highlight after animation
      setTimeout(() => {
        setHighlightedRestaurant(null);
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get random restaurant');
      console.error('Error getting random restaurant:', err);
    }
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading restaurant data...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🍽️ Restaurant Guide</h1>
        <p>Discover great restaurants near your office</p>
      </header>

      <main className="main">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Restaurants ({restaurants.length})</h2>
            <button
              className="randomize-btn"
              onClick={handleRandomize}
              disabled={restaurants.length === 0}
            >
              🎲 Pick Random Restaurant
            </button>
          </div>

          {error && <div className="error">{error}</div>}

          <RestaurantList
            restaurants={restaurants}
            selectedRestaurant={selectedRestaurant}
            highlightedRestaurant={highlightedRestaurant}
            onRestaurantClick={handleRestaurantClick}
          />
        </aside>

        <div className="map-container">
          <Map
            restaurants={restaurants}
            office={office}
            selectedRestaurant={selectedRestaurant}
            onRestaurantClick={handleRestaurantClick}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
