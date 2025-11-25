import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Restaurant } from '@/data/mockData';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="block group">
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-none shadow-sm h-full flex flex-col">
        <div className="relative h-48 overflow-hidden rounded-t-xl">
          <img 
            src={restaurant.image} 
            alt={restaurant.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold shadow-sm">
            {restaurant.deliveryTime}
          </div>
        </div>
        <CardContent className="p-4 flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-gray-800 truncate pr-2">{restaurant.name}</h3>
            <div className="flex items-center gap-1 bg-green-600 text-white px-1.5 py-0.5 rounded text-sm font-bold">
              <span>{restaurant.rating}</span>
              <Star className="w-3 h-3 fill-current" />
            </div>
          </div>
          <div className="flex justify-between items-center text-gray-500 text-sm mb-2">
            <p className="truncate max-w-[70%]">{restaurant.cuisine.join(', ')}</p>
            <p>${restaurant.priceForTwo} for two</p>
          </div>
          <p className="text-gray-400 text-xs truncate">{restaurant.location}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 border-t border-gray-100 mt-auto">
          <div className="flex items-center gap-2 pt-3 w-full">
             <img src="https://b.zmtcdn.com/data/o2_assets/4bf016f32f05d26242cea342f30d47a31595763089.png" alt="safety" className="w-12 h-auto opacity-80" />
             <span className="text-xs text-gray-500">Follows all Max Safety measures to ensure your food is safe</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default RestaurantCard;