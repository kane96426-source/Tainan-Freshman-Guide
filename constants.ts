import { Restaurant, FoodCategory } from './types';

// National University of Tainan (NUTN) coordinates roughly: 22.9825, 120.2065
export const NUTN_COORDS: [number, number] = [22.9825, 120.2065];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Ah-Tang Salty Rice Congee',
    category: FoodCategory.RICE,
    lat: 22.9850,
    lng: 120.1980,
    description: 'Famous traditional salty porridge with milkfish.',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    reviews: [
      { id: 'r1', username: 'john', nickname: 'BigJohn', rating: 5, comment: 'Best porridge in town!', timestamp: Date.now() },
      { id: 'r2', username: 'mary', nickname: 'MaryJane', rating: 4, comment: 'A bit crowded but tasty.', timestamp: Date.now() }
    ]
  },
  {
    id: '2',
    name: 'Tainan Dan Zai Noodles',
    category: FoodCategory.NOODLES,
    lat: 22.9810,
    lng: 120.2050,
    description: 'Classic shrimp flavored noodles, a Tainan staple.',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    reviews: [
      { id: 'r3', username: 'bob', nickname: 'Bobby', rating: 3, comment: 'Portions are small.', timestamp: Date.now() }
    ]
  },
  {
    id: '3',
    name: 'Lily Fruit Shop',
    category: FoodCategory.DESSERT,
    lat: 22.9880,
    lng: 120.2040,
    description: 'Fresh fruit shaved ice and juices.',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    reviews: []
  },
  {
    id: '4',
    name: 'Chun Shui Tang',
    category: FoodCategory.BEVERAGE,
    lat: 22.9830,
    lng: 120.2070,
    description: 'The originator of Bubble Tea.',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    reviews: [
       { id: 'r4', username: 'alice', nickname: 'Ali', rating: 5, comment: 'Expensive but worth it.', timestamp: Date.now() }
    ]
  },
  {
    id: '5',
    name: 'Crispy Fried Chicken',
    category: FoodCategory.SNACK,
    lat: 22.9800,
    lng: 120.2080,
    description: 'Late night fried chicken snack.',
    imageUrl: 'https://picsum.photos/400/300?random=5',
    reviews: []
  },
  {
    id: '6',
    name: 'Beef Soup King',
    category: FoodCategory.RICE,
    lat: 22.9815,
    lng: 120.2020,
    description: 'Fresh beef soup with rice, Tainan style breakfast.',
    imageUrl: 'https://picsum.photos/400/300?random=6',
    reviews: [
        { id: 'r5', username: 'foodie', nickname: 'TainanEats', rating: 5, comment: 'Must try!', timestamp: Date.now() }
    ]
  }
];
