import { IProduct } from './IProduct';

export const MOCK_PRODUCTS: IProduct[] = [
  {
    productId: 'c-1',
    name: 'Oat Milk Latte',
    price: 5.50,
    category: 'Drinks',
    description: 'Double shot, organic oat milk',
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4589816a?auto=format&fit=crop&q=80&w=200',
  },
  {
    productId: 'c-2',
    name: 'Cortado',
    price: 4.25,
    category: 'Drinks',
    description: 'Equal parts espresso and milk',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=200',
  },
  {
    productId: 't-1',
    name: 'Ceremonial Matcha',
    price: 6.50,
    category: 'Drinks',
    description: 'Uji source, hand-whisked',
    image: 'https://images.unsplash.com/photo-1582722872445-44c5cd1e3c52?auto=format&fit=crop&q=80&w=200',
  },
  {
    productId: 'b-1',
    name: 'Sourdough Toast',
    price: 12.00,
    category: 'Main',
    description: 'Avocado & organic seeds',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=200',
  },
  {
    productId: 'b-2',
    name: 'Butter Croissant',
    price: 4.50,
    category: 'Desserts',
    description: 'Double fermented, French butter',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=200',
  }
];
