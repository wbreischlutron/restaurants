import { Restaurant } from '../types';

interface RestaurantListProps {
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  highlightedRestaurant: Restaurant | null;
  onRestaurantClick: (restaurant: Restaurant) => void;
}

export function RestaurantList({
  restaurants,
  selectedRestaurant,
  highlightedRestaurant,
  onRestaurantClick
}: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <div className="loading">
        No restaurants found. Add some restaurants to get started!
      </div>
    );
  }

  return (
    <div className="restaurant-list">
      {restaurants.map((restaurant) => {
        const isSelected = selectedRestaurant?.id === restaurant.id;
        const isHighlighted = highlightedRestaurant?.id === restaurant.id;

        return (
          <div
            key={restaurant.id}
            className={`restaurant-card ${isSelected ? 'selected' : ''} ${isHighlighted ? 'highlighted' : ''}`}
            onClick={() => onRestaurantClick(restaurant)}
          >
            <h3>{restaurant.name}</h3>
            <div className="restaurant-info">
              <div className="cuisine">{restaurant.cuisine}</div>
              {restaurant.price_range && (
                <div className="price-range">{restaurant.price_range}</div>
              )}
              {restaurant.rating && (
                <div className="rating">★ {restaurant.rating}/5</div>
              )}
              <div>{restaurant.address}</div>
              {restaurant.description && (
                <div style={{ marginTop: '0.5rem', fontStyle: 'italic' }}>
                  {restaurant.description}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
