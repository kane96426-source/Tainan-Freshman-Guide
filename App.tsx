import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Menu, LogOut, Map as MapIcon } from 'lucide-react';

import { User, Restaurant, FoodCategory, Review } from './types';
import { MOCK_RESTAURANTS, NUTN_COORDS as NUTN } from './constants';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import RestaurantModal from './components/RestaurantModal';
import StarRating from './components/StarRating';

// Fix Leaflet Default Icon issue in React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Component to handle map flying
const MapController = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 16, { duration: 1.5 });
  }, [center, map]);
  return null;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(MOCK_RESTAURANTS);
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>(FoodCategory.ALL);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>(NUTN);

  // Filter restaurants
  const filteredRestaurants = useMemo(() => {
    if (selectedCategory === FoodCategory.ALL) {
      return restaurants;
    }
    return restaurants.filter(r => r.category === selectedCategory);
  }, [restaurants, selectedCategory]);

  const handleCategorySelect = (category: FoodCategory) => {
    setSelectedCategory(category);
    // On mobile, close sidebar after selection
    if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
    }
    
    // Find the first restaurant in this category to center the map on, if exists
    const firstInCat = restaurants.find(r => 
        category === FoodCategory.ALL ? true : r.category === category
    );
    if (firstInCat) {
        setMapCenter([firstInCat.lat, firstInCat.lng]);
    } else {
        setMapCenter(NUTN); // Fallback
    }
  };

  const handleAddReview = (restaurantId: string, review: Review) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        return { ...r, reviews: [review, ...r.reviews] };
      }
      return r;
    }));
    
    // Update selected restaurant view as well
    if (selectedRestaurant && selectedRestaurant.id === restaurantId) {
        setSelectedRestaurant(prev => prev ? { ...prev, reviews: [review, ...prev.reviews] } : null);
    }
  };

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="relative w-full h-screen overflow-hidden flex bg-gray-100">
      
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        selectedCategory={selectedCategory} 
        onSelectCategory={handleCategorySelect}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Map Area */}
      <div className="flex-1 relative h-full w-full z-0">
        
        {/* Top Left Search/Menu Button */}
        <div className="absolute top-4 left-4 z-[1000]">
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="bg-white p-3 rounded-full shadow-lg hover:bg-orange-50 text-orange-600 transition-colors"
           >
             <Menu size={24} />
           </button>
        </div>

        {/* Top Right User Info */}
        <div className="absolute top-4 right-4 z-[1000] flex items-center gap-3">
            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="font-medium text-gray-700 text-sm">Hi, {user.nickname}</span>
            </div>
            <button 
                onClick={() => setUser(null)}
                className="bg-white p-2 rounded-full shadow-lg text-gray-500 hover:text-red-500 transition-colors"
                title="Logout"
            >
                <LogOut size={20} />
            </button>
        </div>

        <MapContainer 
          center={NUTN} 
          zoom={15} 
          className="h-full w-full"
          style={{ height: '100%', width: '100%', zIndex: 0 }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapController center={mapCenter} />

          {/* NUTN Center Marker */}
          <Marker position={NUTN}>
              <Popup>
                  <div className="text-center">
                    <MapIcon className="inline-block text-blue-600 mb-1" size={20}/>
                    <h3 className="font-bold">NUTN</h3>
                    <p className="text-xs">2km Radius Center</p>
                  </div>
              </Popup>
          </Marker>

          {/* Restaurant Markers */}
          {filteredRestaurants.map((restaurant) => {
             const avgRating = restaurant.reviews.length > 0 
                ? restaurant.reviews.reduce((a, b) => a + b.rating, 0) / restaurant.reviews.length 
                : 0;

             return (
                <Marker 
                    key={restaurant.id} 
                    position={[restaurant.lat, restaurant.lng]}
                    eventHandlers={{
                        click: () => {
                            setMapCenter([restaurant.lat, restaurant.lng]);
                            setSelectedRestaurant(restaurant);
                        }
                    }}
                >
                    <Popup>
                        <div className="min-w-[150px] cursor-pointer" onClick={() => setSelectedRestaurant(restaurant)}>
                            <img src={restaurant.imageUrl} className="w-full h-24 object-cover rounded mb-2" alt="preview"/>
                            <h3 className="font-bold text-gray-800">{restaurant.name}</h3>
                            <div className="flex items-center mt-1">
                                <StarRating rating={avgRating} size={12}/>
                                <span className="text-xs text-gray-500 ml-1">({restaurant.reviews.length})</span>
                            </div>
                            <p className="text-xs text-orange-600 mt-1 font-semibold">{restaurant.category}</p>
                            <button className="text-xs text-blue-500 underline mt-2">View & Review</button>
                        </div>
                    </Popup>
                </Marker>
             );
          })}
        </MapContainer>
      </div>

      {/* Restaurant Detail Modal */}
      {selectedRestaurant && (
        <RestaurantModal 
            restaurant={selectedRestaurant} 
            user={user} 
            onClose={() => setSelectedRestaurant(null)}
            onAddReview={handleAddReview}
        />
      )}
    </div>
  );
};

export default App;