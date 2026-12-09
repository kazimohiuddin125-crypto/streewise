export type Category = 'All' | 'Outerwear' | 'Tops' | 'Bottoms' | 'Accessories';

export type CollectionTag = 'best-sellers' | 'new-in' | 'sale';

export type Swatch = {
  name: string;
  hex: string;
  image: string;
};

export type Product = {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  compareAtPrice?: number;
  image: string;
  hoverImage?: string;
  color: string;
  badge?: string;
  description: string;
  sizes: string[];
  swatches: Swatch[];
  tags: CollectionTag[];
};

export type CartItem = Product & {
  quantity: number;
  size?: string;
};

function swatch(name: string, hex: string, image: string): Swatch {
  return { name, hex, image };
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Arc Shell Jacket',
    category: 'Outerwear',
    price: 1890,
    color: 'Black / Stone',
    badge: 'New arrival',
    description: 'A weatherproof daily shell with sealed seams, storm cuffs and a quiet matte finish. Cut to layer over knitwear without bulk.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.pexels.com/photos/17459731/pexels-photo-17459731.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/17459726/pexels-photo-17459726.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Black', '#141414', 'https://images.pexels.com/photos/17459731/pexels-photo-17459731.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Stone', '#b8b2a7', 'https://images.pexels.com/photos/17459726/pexels-photo-17459726.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['best-sellers', 'new-in'],
  },
  {
    id: 2,
    name: 'Studio Heavy Tee',
    category: 'Tops',
    price: 640,
    color: 'Soft white',
    description: '240gsm compact cotton with a structured drape and ribbed collar. Pre-shrunk, garment-dyed, made to keep its shape.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.pexels.com/photos/5692478/pexels-photo-5692478.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Soft white', '#f1efe8', 'https://images.pexels.com/photos/5692478/pexels-photo-5692478.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Ink', '#1d1f1c', 'https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['best-sellers'],
  },
  {
    id: 3,
    name: 'Uniform Cargo',
    category: 'Bottoms',
    price: 1180,
    compareAtPrice: 1480,
    color: 'Dust olive',
    badge: 'Sale',
    description: 'Relaxed cargo trousers in brushed cotton twill with a tapered leg, hidden zip pockets and a garment-washed softness.',
    sizes: ['28', '30', '32', '34', '36'],
    image: 'https://images.pexels.com/photos/9539101/pexels-photo-9539101.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/7393316/pexels-photo-7393316.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Dust olive', '#6b6a52', 'https://images.pexels.com/photos/9539101/pexels-photo-9539101.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Black', '#141414', 'https://images.pexels.com/photos/7393316/pexels-photo-7393316.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['sale'],
  },
  {
    id: 4,
    name: 'Frame Blazer',
    category: 'Outerwear',
    price: 2120,
    color: 'Charcoal',
    description: 'A softly tailored single-breasted blazer with natural shoulders and a half-lined body. Wool-blend suiting with a dry handle.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.pexels.com/photos/10326143/pexels-photo-10326143.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/41347151/pexels-photo-41347151.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Charcoal', '#35363a', 'https://images.pexels.com/photos/10326143/pexels-photo-10326143.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Espresso', '#4a3c30', 'https://images.pexels.com/photos/41347151/pexels-photo-41347151.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['best-sellers'],
  },
  {
    id: 5,
    name: 'Core Rib Tank',
    category: 'Tops',
    price: 480,
    color: 'Natural white',
    badge: 'New arrival',
    description: 'A close-fitting rib tank with raw-edge trims and a slightly cropped body. Layer it or wear it alone.',
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.pexels.com/photos/3965575/pexels-photo-3965575.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/29132572/pexels-photo-29132572.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Natural', '#efe9dd', 'https://images.pexels.com/photos/3965575/pexels-photo-3965575.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Clay', '#a9896f', 'https://images.pexels.com/photos/29132572/pexels-photo-29132572.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['new-in'],
  },
  {
    id: 6,
    name: 'No. 04 Cap',
    category: 'Accessories',
    price: 420,
    color: 'Faded black',
    description: 'Six-panel cap in washed cotton canvas with a brass slider and unstructured crown. One size, made to soften with wear.',
    sizes: ['One size'],
    image: 'https://images.pexels.com/photos/15965650/pexels-photo-15965650.png?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/17459726/pexels-photo-17459726.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Faded black', '#232323', 'https://images.pexels.com/photos/15965650/pexels-photo-15965650.png?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Sand', '#cfc4ae', 'https://images.pexels.com/photos/17459726/pexels-photo-17459726.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['best-sellers'],
  },
  {
    id: 9,
    name: 'Tailored Trouser',
    category: 'Bottoms',
    price: 960,
    compareAtPrice: 1280,
    color: 'Ecru',
    badge: 'Sale',
    description: 'A wide-leg trouser with a pleated front, hook-and-bar closure and a fluid tencel blend that moves easily.',
    sizes: ['28', '30', '32', '34'],
    image: 'https://images.pexels.com/photos/7393316/pexels-photo-7393316.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/9539101/pexels-photo-9539101.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Ecru', '#e4dbc9', 'https://images.pexels.com/photos/7393316/pexels-photo-7393316.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Charcoal', '#35363a', 'https://images.pexels.com/photos/9539101/pexels-photo-9539101.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['new-in', 'sale'],
  },
  {
    id: 7,
    name: 'Dropshoulder Polo',
    category: 'Tops',
    price: 760,
    color: 'Fog grey',
    badge: 'New arrival',
    description: 'A dropped-product polo in silky mercerised cotton with a two-button placket and boxy, cropped proportion.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/5692478/pexels-photo-5692478.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Fog grey', '#a3a4a0', 'https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Cream', '#f1efe8', 'https://images.pexels.com/photos/5692478/pexels-photo-5692478.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['new-in'],
  },
  {
    id: 8,
    name: 'Oversized Hoodie',
    category: 'Tops',
    price: 880,
    compareAtPrice: 1100,
    color: 'Warm sand',
    badge: 'Sale',
    description: 'Heavyweight loopback fleece with a double-layer hood, boxy fit and dropped seams. Garment-dyed for a lived-in tone.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.pexels.com/photos/8960117/pexels-photo-8960117.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    hoverImage: 'https://images.pexels.com/photos/41347151/pexels-photo-41347151.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    swatches: [
      swatch('Warm sand', '#cbb99d', 'https://images.pexels.com/photos/8960117/pexels-photo-8960117.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
      swatch('Night', '#17181a', 'https://images.pexels.com/photos/41347151/pexels-photo-41347151.jpeg?auto=compress&cs=tinysrgb&h=900&w=720'),
    ],
    tags: ['best-sellers', 'sale'],
  },
];

export const categories: Category[] = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories'];

export function formatPrice(price: number): string {
  return `৳${price.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function discountPercent(product: Product): number | null {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) {
    return null;
  }

  return Math.round((1 - product.price / product.compareAtPrice) * 100);
}
