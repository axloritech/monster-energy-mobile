import { ImageSourcePropType } from 'react-native';
export type Category = 'All' | 'Original' | 'Ultra' | 'Juiced';
export type Size = { id: string; label: string; price: number };
export type Product = {
  id: string;
  name: string;
  flavour: string;
  category: Exclude<Category, 'All'>;
  accent: string;
  image?: ImageSourcePropType;
  tagline: string;
  description: string;
  badge: string;
  sizes: Size[];
};
// All prices are demo Nigerian naira, stored as integer kobo. No live inventory.
export const products: Product[] = [
  {
    id: 'original',
    name: 'Original',
    flavour: 'The iconic energy blend',
    category: 'Original',
    accent: '#B4EF33',
    image: require('../../assets/products/original.jpg'),
    badge: 'THE ORIGINAL',
    tagline: 'THE ONE THAT\nSTARTED IT ALL.',
    description:
      'Bold, smooth and unmistakably Monster. The original energy blend with a sweet, full-bodied finish. Pick your can, turn it up and make it yours.',
    sizes: [
      { id: '500', label: '500 ml', price: 180000 },
      { id: '4pack', label: '4 × 500 ml', price: 680000 },
    ],
  },
  {
    id: 'ultra-white',
    name: 'Ultra White',
    flavour: 'Light citrus · Zero sugar',
    category: 'Ultra',
    accent: '#BEE3EF',
    image: require('../../assets/products/ultra-white.jpg'),
    badge: 'ZERO SUGAR',
    tagline: 'ALL ENERGY.\nZERO SUGAR.',
    description:
      'A lighter take on the Monster experience. Crisp citrus flavour, a clean finish and zero sugar. Big on refreshment, without the ordinary.',
    sizes: [
      { id: '500', label: '500 ml', price: 200000 },
      { id: '4pack', label: '4 × 500 ml', price: 760000 },
    ],
  },
  {
    id: 'mango-loco',
    name: 'Mango Loco',
    flavour: 'Juicy tropical mango',
    category: 'Juiced',
    accent: '#FFC45C',
    image: require('../../assets/products/mango-loco.jpg'),
    badge: 'TROPICAL HIT',
    tagline: 'A LITTLE\nLOCO. A LOT\nOF MANGO.',
    description:
      'Take the tropical route. A vibrant mango-forward juice blend with the unmistakable Monster attitude. Bright, juicy and made for your next adventure.',
    sizes: [
      { id: '500', label: '500 ml', price: 220000 },
      { id: '4pack', label: '4 × 500 ml', price: 840000 },
    ],
  },
  {
    id: 'ultra-rosa',
    name: 'Ultra Rosa',
    flavour: 'Bright berry · Zero sugar',
    category: 'Ultra',
    accent: '#F4A4C6',
    image: require('../../assets/products/ultra-rosa.jpg'),
    badge: 'ZERO SUGAR',
    tagline: 'ROSA IS\nA STATE\nOF MIND.',
    description:
      'A refreshingly bright berry-inspired flavour, wrapped in pink. Ultra Rosa brings a smooth, floral finish and zero sugar to the Ultra collection.',
    sizes: [
      { id: '500', label: '500 ml', price: 200000 },
      { id: '4pack', label: '4 × 500 ml', price: 760000 },
    ],
  },
];
export const categories: Category[] = ['All', 'Original', 'Ultra', 'Juiced'];
export const findProduct = (id: string) => products.find((p) => p.id === id);
export function searchProducts(query: string, category: Category = 'All') {
  const q = query.trim().toLowerCase();
  return products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      `${p.name} ${p.flavour} ${p.category}`.toLowerCase().includes(q),
  );
}
