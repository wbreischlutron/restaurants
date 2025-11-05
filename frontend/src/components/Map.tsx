import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Restaurant, OfficeConfig } from '../types';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icons
const officeIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const restaurantIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const selectedRestaurantIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [30, 49],
  iconAnchor: [15, 49],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapUpdaterProps {
  restaurants: Restaurant[];
  office: OfficeConfig;
  selectedRestaurant: Restaurant | null;
}

function MapUpdater({ restaurants, office, selectedRestaurant }: MapUpdaterProps) {
  const map = useMap();

  useEffect(() => {
    if (selectedRestaurant) {
      map.setView([selectedRestaurant.latitude, selectedRestaurant.longitude], 15);
    } else if (restaurants.length > 0) {
      const bounds = L.latLngBounds([
        [office.latitude, office.longitude],
        ...restaurants.map(r => [r.latitude, r.longitude] as [number, number])
      ]);
      map.fitBounds(bounds, { padding: [50, 50] });
    } else {
      map.setView([office.latitude, office.longitude], 13);
    }
  }, [map, restaurants, office, selectedRestaurant]);

  return null;
}

interface MapProps {
  restaurants: Restaurant[];
  office: OfficeConfig;
  selectedRestaurant: Restaurant | null;
  onRestaurantClick: (restaurant: Restaurant) => void;
}

export function Map({ restaurants, office, selectedRestaurant, onRestaurantClick }: MapProps) {
  return (
    <MapContainer
      center={[office.latitude, office.longitude]}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapUpdater
        restaurants={restaurants}
        office={office}
        selectedRestaurant={selectedRestaurant}
      />

      {/* Office marker */}
      <Marker position={[office.latitude, office.longitude]} icon={officeIcon}>
        <Popup>
          <strong>Your Office</strong>
        </Popup>
      </Marker>

      {/* Restaurant markers */}
      {restaurants.map((restaurant) => (
        <Marker
          key={restaurant.id}
          position={[restaurant.latitude, restaurant.longitude]}
          icon={selectedRestaurant?.id === restaurant.id ? selectedRestaurantIcon : restaurantIcon}
          eventHandlers={{
            click: () => onRestaurantClick(restaurant)
          }}
        >
          <Popup>
            <div style={{ minWidth: '200px' }}>
              <strong style={{ fontSize: '1.1em' }}>{restaurant.name}</strong>
              <div style={{ marginTop: '0.5rem' }}>
                <div><strong>Cuisine:</strong> {restaurant.cuisine}</div>
                {restaurant.price_range && <div><strong>Price:</strong> {restaurant.price_range}</div>}
                {restaurant.rating && <div><strong>Rating:</strong> {restaurant.rating}/5</div>}
                <div style={{ marginTop: '0.5rem', fontSize: '0.9em' }}>{restaurant.address}</div>
                {restaurant.phone && <div style={{ fontSize: '0.9em' }}>{restaurant.phone}</div>}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
