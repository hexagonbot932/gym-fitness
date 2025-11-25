import { SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { useState, useEffect } from "react";
import { MenuItem } from "@/data/mockData";
import { Trash2, Plus, Minus } from "lucide-react";

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartSheetProps {
  onClose: () => void;
}

// Simple event bus for cart updates (since we don't have a global state manager like Redux/Context for this MVP)
export const cartEventBus = new EventTarget();

export const addToCart = (item: MenuItem) => {
  const event = new CustomEvent('addToCart', { detail: item });
  cartEventBus.dispatchEvent(event);
};

const CartSheet = ({ onClose }: CartSheetProps) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const handleAddToCart = (e: Event) => {
      const item = (e as CustomEvent).detail as MenuItem;
      setCartItems(prev => {
        const existing = prev.find(i => i.id === item.id);
        if (existing) {
          return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      toast({
        title: "Added to cart",
        description: `${item.name} has been added to your cart.`,
      });
    };

    cartEventBus.addEventListener('addToCart', handleAddToCart);
    return () => cartEventBus.removeEventListener('addToCart', handleAddToCart);
  }, [toast]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <SheetContent className="w-full sm:max-w-md flex flex-col h-full">
      <SheetHeader>
        <SheetTitle className="text-2xl font-bold">Your Order</SheetTitle>
      </SheetHeader>
      
      <ScrollArea className="flex-1 -mx-6 px-6 my-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <img src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png" alt="Empty Cart" className="w-48 opacity-50 mb-4" />
            <p>Your cart is empty</p>
            <p className="text-sm">Add items from a restaurant menu</p>
          </div>
        ) : (
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h4 className="font-medium text-sm">{item.name}</h4>
                    <p className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">${item.price} each</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border rounded-md shadow-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-100 text-red-500"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-medium w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-100 text-green-600"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button 
                      onClick={() => updateQuantity(item.id, -item.quantity)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {cartItems.length > 0 && (
        <div className="space-y-4 pt-4 border-t">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Item Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span>$2.99</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Taxes & Charges</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-bold text-lg">
              <span>Grand Total</span>
              <span>${(total + 2.99 + (total * 0.1)).toFixed(2)}</span>
            </div>
          </div>
          <SheetFooter>
            <Button className="w-full bg-red-500 hover:bg-red-600 h-12 text-lg" onClick={() => {
              toast({ title: "Order Placed!", description: "Your delicious food is on the way." });
              setCartItems([]);
              onClose();
            }}>
              Place Order
            </Button>
          </SheetFooter>
        </div>
      )}
    </SheetContent>
  );
};

export default CartSheet;