import Navbar from '@/components/Navbar';
import RestaurantCard from '@/components/RestaurantCard';
import { restaurants } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

const RestaurantListing = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="text-xs text-gray-400 mb-4">
          Home / USA / Los Angeles / <span className="text-gray-600">Delivery Restaurants</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-6">Delivery Restaurants in Los Angeles</h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 sticky top-20 z-40 bg-white py-2">
          <Button variant="outline" className="text-gray-500 border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" /> Filters
          </Button>
          <Button variant="outline" className="text-gray-500 border-gray-300 rounded-lg hover:bg-gray-50">Rating: 4.0+</Button>
          <Button variant="outline" className="text-gray-500 border-gray-300 rounded-lg hover:bg-gray-50">Pure Veg</Button>
          <Button variant="outline" className="text-gray-500 border-gray-300 rounded-lg hover:bg-gray-50">Cuisines</Button>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
          {restaurants.map((restaurant) => (
            <RestaurantCard key={`${restaurant.id}-duplicate`} restaurant={{...restaurant, id: `${restaurant.id}-dup`}} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantListing;