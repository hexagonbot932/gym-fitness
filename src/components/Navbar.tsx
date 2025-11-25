import { Link } from 'react-router-dom';
import { Search, MapPin, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import CartSheet from './CartSheet';
import { useState } from 'react';

interface NavbarProps {
  cartItemsCount?: number;
}

const Navbar = ({ cartItemsCount = 0 }: NavbarProps) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <img src="/assets/logo-foodizo.png" alt="Foodizo" className="h-8 w-auto" />
          <span className="text-2xl font-extrabold italic text-red-500 hidden sm:block">Foodizo</span>
        </Link>

        {/* Search Bar - Hidden on mobile, visible on md+ */}
        <div className="hidden md:flex items-center flex-1 max-w-2xl mx-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow p-2 gap-2">
          <div className="flex items-center gap-2 border-r px-2 w-1/3">
            <MapPin className="text-red-400 w-5 h-5" />
            <Input 
              type="text" 
              placeholder="Los Angeles" 
              className="border-none shadow-none focus-visible:ring-0 h-8 p-0" 
            />
          </div>
          <div className="flex items-center gap-2 flex-1 px-2">
            <Search className="text-gray-400 w-5 h-5" />
            <Input 
              type="text" 
              placeholder="Search for restaurant, cuisine or a dish" 
              className="border-none shadow-none focus-visible:ring-0 h-8 p-0" 
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-gray-500 hover:text-red-500 font-medium hidden sm:block">
            Log in
          </Button>
          <Button variant="ghost" className="text-gray-500 hover:text-red-500 font-medium hidden sm:block">
            Sign up
          </Button>
          
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <CartSheet onClose={() => setIsCartOpen(false)} />
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;