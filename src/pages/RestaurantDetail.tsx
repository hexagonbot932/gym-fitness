import { useParams } from 'react-router-dom';
import { restaurants } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import { Star, Clock, Info, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { addToCart } from '@/components/CartSheet';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

const RestaurantDetail = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === id) || restaurants[0];
  const [activeCategory, setActiveCategory] = useState(restaurant.menu[0].category);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-4">
        {/* Restaurant Header */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 h-[300px] md:h-[400px] mb-4 overflow-hidden rounded-xl">
            <div className="col-span-2 h-full">
              <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="grid grid-rows-2 gap-2 h-full">
              <img src="https://source.unsplash.com/random/800x600?food" alt="Gallery 1" className="w-full h-full object-cover" />
              <div className="relative">
                 <img src="https://source.unsplash.com/random/800x600?restaurant" alt="Gallery 2" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-lg cursor-pointer hover:bg-black/60 transition-colors">
                   View Gallery
                 </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
              <p className="text-gray-500 mb-1">{restaurant.cuisine.join(', ')}</p>
              <p className="text-gray-400 text-sm mb-2">{restaurant.location}</p>
              <div className="flex gap-4 text-sm text-gray-500">
                <span className="text-red-500 font-bold">Open Now</span>
                <span>|</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {restaurant.deliveryTime}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-green-700 text-white px-3 py-2 rounded-lg flex flex-col items-center shadow-md">
                <span className="text-xl font-bold flex items-center gap-1">
                  {restaurant.rating} <Star className="w-4 h-4 fill-current" />
                </span>
                <span className="text-[10px] opacity-80 border-t border-white/30 w-full text-center mt-1 pt-1">DINING</span>
              </div>
              <div className="bg-green-700 text-white px-3 py-2 rounded-lg flex flex-col items-center shadow-md">
                <span className="text-xl font-bold flex items-center gap-1">
                  4.2 <Star className="w-4 h-4 fill-current" />
                </span>
                <span className="text-[10px] opacity-80 border-t border-white/30 w-full text-center mt-1 pt-1">DELIVERY</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Menu Section */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Categories */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-24 border-r pr-4">
              <h3 className="font-bold text-lg mb-4 text-right md:text-left">Categories</h3>
              <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2">
                {restaurant.menu.map((section) => (
                  <button
                    key={section.category}
                    onClick={() => setActiveCategory(section.category)}
                    className={`text-left px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                      activeCategory === section.category 
                        ? 'bg-red-50 text-red-500 font-bold border-r-4 border-red-500' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {section.category} ({section.items.length})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Order Online</h2>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input placeholder="Search within menu" className="pl-9" />
              </div>
            </div>

            {restaurant.menu.map((section) => (
              <div key={section.category} className="mb-12" id={section.category}>
                <h3 className="text-xl font-bold mb-6 pb-2 border-b">{section.category}</h3>
                <div className="space-y-8">
                  {section.items.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <img 
                          src={`https://source.unsplash.com/random/200x200?food,${item.name.split(' ')[0]}`} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        {item.isVeg ? (
                          <div className="absolute top-2 left-2 bg-white p-0.5 rounded shadow-sm">
                            <div className="border border-green-600 p-0.5 rounded-sm">
                              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            </div>
                          </div>
                        ) : (
                           <div className="absolute top-2 left-2 bg-white p-0.5 rounded shadow-sm">
                            <div className="border border-red-600 p-0.5 rounded-sm">
                              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-800">{item.name}</h4>
                        <p className="font-medium text-gray-700 mb-1">${item.price}</p>
                        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{item.description}</p>
                        <Button 
                          variant="outline" 
                          className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600"
                          onClick={() => addToCart(item)}
                        >
                          Add +
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;