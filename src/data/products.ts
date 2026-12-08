export type Category = 'All' | 'Outerwear' | 'Tops' | 'Bottoms' | 'Accessories';

export type Product = {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  image: string;
  color: string;
  badge?: string;
};

export type CartItem = Product & {
  quantity: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Arc Shell Jacket',
    category: 'Outerwear',
    price: 189,
    color: 'Black / Stone',
    badge: 'New arrival',
    image: 'https://images.pexels.com/photos/36327163/pexels-photo-36327163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 2,
    name: 'Studio Heavy Tee',
    category: 'Tops',
    price: 64,
    color: 'Soft white',
    image: 'https://images.pexels.com/photos/13094233/pexels-photo-13094233.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 3,
    name: 'Uniform Cargo',
    category: 'Bottoms',
    price: 118,
    color: 'Dust olive',
    image: 'https://images.pexels.com/photos/11232181/pexels-photo-11232181.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 4,
    name: 'Frame Blazer',
    category: 'Outerwear',
    price: 212,
    color: 'Charcoal',
    image: 'https://images.pexels.com/photos/5432169/pexels-photo-5432169.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 5,
    name: 'Core Rib Tank',
    category: 'Tops',
    price: 48,
    color: 'Natural white',
    image: 'https://images.pexels.com/photos/31132019/pexels-photo-31132019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 6,
    name: 'No. 04 Cap',
    category: 'Accessories',
    price: 42,
    color: 'Faded black',
    image: 'https://images.pexels.com/photos/20248583/pexels-photo-20248583.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const categories: Category[] = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories'];

export function formatPrice(price: number): string {
  return `${price.toFixed(2)}`;
}
