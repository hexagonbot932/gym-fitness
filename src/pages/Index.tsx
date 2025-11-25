import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories, restaurants } from '@/data/mockData';
import RestaurantCard from '@/components/RestaurantCard';
import { Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Custom Navbar for Homepage */}
      <div className="relative h-[500px] w-full">
        <div className="absolute inset-0">
          <img 
            src="/assets/hero-bg-food-spread.jpg" 
            alt="Food Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
        </div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col">
          {/* Transparent Nav */}
          <nav className="flex justify-between items-center py-6 text-white">
            <div className="font-bold text-sm cursor-pointer hover:text-gray-200">Get the App</div>
            <div className="flex gap-6 text-lg font-light">
              <span className="cursor-pointer hover:text-gray-200">Investor Relations</span>
              <span className="cursor-pointer hover:text-gray-200">Add restaurant</span>
              <span className="cursor-pointer hover:text-gray-200">Log in</span>
              <span className="cursor-pointer hover:text-gray-200">Sign up</span>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-8 -mt-20">
            <img src="/assets/logo-foodizo_variant_1.png" alt="Foodizo" className="h-16 w-auto invert brightness-0 filter drop-shadow-lg" />
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-md italic">Foodizo</h1>
            <p className="text-xl md:text-3xl text-white font-light">Discover the best food & drinks in Los Angeles</p>
            
            {/* Search Bar */}
            <div className="w-full max-w-4xl bg-white rounded-lg p-3 flex flex-col md:flex-row gap-2 shadow-2xl">
              <div className="flex items-center gap-2 px-2 md:w-1/3 md:border-r">
                <MapPin className="text-red-400 w-6 h-6" />
                <Input 
                  className="border-none shadow-none text-lg h-10 focus-visible:ring-0" 
                  placeholder="Los Angeles" 
                />
              </div>
              <div className="flex items-center gap-2 px-2 flex-1">
                <Search className="text-gray-500 w-6 h-6" />
                <Input 
                  className="border-none shadow-none text-lg h-10 focus-visible:ring-0" 
                  placeholder="Search for restaurant, cuisine or a dish" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 space-y-16">
        
        {/* Categories */}
        <section>
          <div className="grid md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <Link to="/delivery" key={category.id} className="group overflow-hidden rounded-xl border shadow-sm hover:shadow-lg transition-all cursor-pointer relative h-64">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t">
                  <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
                  <p className="text-gray-500">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Collections */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-3xl font-semibold text-gray-800 mb-2">Collections</h2>
              <p className="text-gray-500 text-lg">Explore curated lists of top restaurants, cafes, pubs, and bars in Los Angeles, based on trends</p>
            </div>
            <Button variant="link" className="text-red-500 text-md">All collections in Los Angeles &rarr;</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative h-80 rounded-lg overflow-hidden cursor-pointer group">
                <img 
                  src={`https://source.unsplash.com/random/400x800?restaurant,food&sig=${i}`} 
                  alt="Collection" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-lg font-bold">Trending This Week</h4>
                  <p className="text-sm opacity-90">30 Places</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Restaurants */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">Popular places to eat in Los Angeles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </section>

      </div>
      
      {/* Footer */}
      <footer className="bg-gray-50 py-12 border-t mt-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-8">
             <span className="text-3xl font-extrabold italic text-black">Foodizo</span>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-gray-500 text-sm">
            <div className="space-y-2">
              <h5 className="font-bold text-black tracking-widest uppercase mb-2">About Foodizo</h5>
              <p>Who We Are</p>
              <p>Blog</p>
              <p>Work With Us</p>
              <p>Investor Relations</p>
            </div>
            <div className="space-y-2">
              <h5 className="font-bold text-black tracking-widest uppercase mb-2">For Restaurants</h5>
              <p>Partner With Us</p>
              <p>Apps For You</p>
            </div>
            <div className="space-y-2">
              <h5 className="font-bold text-black tracking-widest uppercase mb-2">Learn More</h5>
              <p>Privacy</p>
              <p>Security</p>
              <p>Terms</p>
            </div>
            <div className="space-y-2">
              <h5 className="font-bold text-black tracking-widest uppercase mb-2">Social Links</h5>
              <div className="flex gap-2">
                {/* Social Icons Placeholder */}
                <div className="w-6 h-6 bg-black rounded-full"></div>
                <div className="w-6 h-6 bg-black rounded-full"></div>
                <div className="w-6 h-6 bg-black rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-xs text-gray-400">
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners. 2024 © Foodizo™ Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;