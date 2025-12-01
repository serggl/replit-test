import coffeeImg from '@assets/generated_images/latte_art_coffee_close_up.png';
import teaImg from '@assets/generated_images/herbal_tea_in_glass_pot.png';
import cakeImg from '@assets/generated_images/chocolate_cake_slice.png';
import croissantImg from '@assets/generated_images/fresh_croissant.png';
import { MenuItem } from '@/lib/store';

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: '1',
    name: 'Kilimanjaro Roast',
    description: 'Single-origin medium roast from local slopes with notes of berry and citrus.',
    price: 4.50,
    category: 'coffee',
    image: coffeeImg
  },
  {
    id: '2',
    name: 'Arusha House Latte',
    description: 'Our signature espresso blend with velvety steamed milk and a hint of vanilla.',
    price: 5.00,
    category: 'coffee',
    image: coffeeImg
  },
  {
    id: '3',
    name: 'Double Espresso',
    description: 'A powerful shot of our dark roast, rich in crema and flavor.',
    price: 3.50,
    category: 'coffee',
    image: coffeeImg
  },
  {
    id: '4',
    name: 'Cold Brew',
    description: 'Steeped for 24 hours for a smooth, low-acid coffee experience.',
    price: 4.75,
    category: 'coffee',
    image: coffeeImg
  },
  
  // Tea
  {
    id: '5',
    name: 'Serengeti Spice Chai',
    description: 'Black tea spiced with cardamom, cinnamon, and ginger.',
    price: 4.25,
    category: 'tea',
    image: teaImg
  },
  {
    id: '6',
    name: 'Earl Grey Supreme',
    description: 'Premium black tea infused with bergamot oil.',
    price: 3.75,
    category: 'tea',
    image: teaImg
  },
  {
    id: '7',
    name: 'Fresh Mint Infusion',
    description: 'Fresh mint leaves steeped in hot water, refreshing and digestive.',
    price: 3.50,
    category: 'tea',
    image: teaImg
  },
  
  // Desserts
  {
    id: '8',
    name: 'Dark Chocolate Mud Cake',
    description: 'Rich, dense chocolate cake served with fresh cream.',
    price: 6.50,
    category: 'dessert',
    image: cakeImg
  },
  {
    id: '9',
    name: 'Passion Fruit Cheesecake',
    description: 'Creamy cheesecake topped with local passion fruit coulis.',
    price: 6.00,
    category: 'dessert',
    image: cakeImg
  },
  {
    id: '10',
    name: 'Tiramisu',
    description: 'Classic Italian dessert made with our house espresso.',
    price: 7.00,
    category: 'dessert',
    image: cakeImg
  },
  
  // Snacks
  {
    id: '11',
    name: 'Butter Croissant',
    description: 'Flaky, buttery pastry baked fresh every morning.',
    price: 3.00,
    category: 'snack',
    image: croissantImg
  },
  {
    id: '12',
    name: 'Avocado Toast',
    description: 'Sourdough bread topped with smashed avocado, chili flakes, and lime.',
    price: 8.50,
    category: 'snack',
    image: croissantImg
  },
  {
    id: '13',
    name: 'Savory Cheese Scone',
    description: 'Warm scone packed with aged cheddar and herbs.',
    price: 3.50,
    category: 'snack',
    image: croissantImg
  }
];
