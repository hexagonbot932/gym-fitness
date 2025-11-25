export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  isVeg: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  deliveryTime: string;
  priceForTwo: number;
  image: string;
  location: string;
  menu: {
    category: string;
    items: MenuItem[];
  }[];
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizza Paradise',
    cuisine: ['Italian', 'Pizza', 'Fast Food'],
    rating: 4.5,
    deliveryTime: '30-40 min',
    priceForTwo: 30,
    image: '/assets/restaurant-pizza.jpg',
    location: 'Downtown',
    menu: [
      {
        category: 'Recommended',
        items: [
          { id: 'p1', name: 'Margherita Pizza', description: 'Classic cheese and tomato base', price: 12, isVeg: true },
          { id: 'p2', name: 'Pepperoni Feast', description: 'Loaded with spicy pepperoni', price: 15, isVeg: false },
        ]
      },
      {
        category: 'Sides',
        items: [
          { id: 's1', name: 'Garlic Bread', description: 'Buttery garlic goodness', price: 5, isVeg: true },
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Burger Hub',
    cuisine: ['American', 'Burgers'],
    rating: 4.2,
    deliveryTime: '25-35 min',
    priceForTwo: 25,
    image: '/assets/restaurant-burger.jpg',
    location: 'Westside',
    menu: [
      {
        category: 'Burgers',
        items: [
          { id: 'b1', name: 'Classic Cheeseburger', description: 'Beef patty with cheddar', price: 10, isVeg: false },
          { id: 'b2', name: 'Veggie Delight', description: 'Plant-based patty', price: 11, isVeg: true },
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Sushi World',
    cuisine: ['Japanese', 'Sushi', 'Asian'],
    rating: 4.8,
    deliveryTime: '40-50 min',
    priceForTwo: 50,
    image: '/assets/restaurant-sushi.jpg',
    location: 'Uptown',
    menu: [
      {
        category: 'Sushi Rolls',
        items: [
          { id: 'su1', name: 'California Roll', description: 'Crab, avocado, cucumber', price: 8, isVeg: false },
          { id: 'su2', name: 'Spicy Tuna Roll', description: 'Fresh tuna with spicy mayo', price: 9, isVeg: false },
        ]
      }
    ]
  },
  {
    id: '4',
    name: 'Curry House',
    cuisine: ['Indian', 'Curry'],
    rating: 4.6,
    deliveryTime: '35-45 min',
    priceForTwo: 35,
    image: '/assets/restaurant-indian.jpg',
    location: 'Midtown',
    menu: [
      {
        category: 'Curries',
        items: [
          { id: 'c1', name: 'Butter Chicken', description: 'Creamy tomato sauce', price: 14, isVeg: false },
          { id: 'c2', name: 'Paneer Tikka', description: 'Grilled cottage cheese', price: 13, isVeg: true },
        ]
      },
      {
        category: 'Breads',
        items: [
          { id: 'br1', name: 'Garlic Naan', description: 'Oven baked flatbread', price: 3, isVeg: true },
        ]
      }
    ]
  }
];

export const categories = [
  { id: '1', name: 'Dining Out', image: '/assets/category-dining.jpg', description: 'View the city\'s favourite dining venues' },
  { id: '2', name: 'Delivery', image: '/assets/category-delivery.jpg', description: 'Everything you love, delivered' },
];