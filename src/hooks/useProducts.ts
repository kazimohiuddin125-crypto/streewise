import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { products as fallbackProducts, type Product } from '@/data/products';

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_bdt: number;
  compare_at_price_bdt: number | null;
  stock_quantity: number;
  image_url: string;
  hover_image_url: string | null;
  color_name: string;
  sizes: string[];
  swatches: { name: string; hex: string; image?: string }[] | null;
  tags: string[];
  sku: string | null;
  badge?: string;
  is_active: boolean;
  category_id: string | null;
  categories: { name: string } | null;
};

export type AdminProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_id: string | null;
  categoryName: string;
  priceBdt: number;
  compareAtPriceBdt: number | null;
  stockQuantity: number;
  sku: string | null;
  imageUrl: string;
  hoverImageUrl: string | null;
  colorName: string;
  sizes: string[];
  swatches: { name: string; hex: string; image?: string }[];
  tags: string[];
  isActive: boolean;
};

function toStorefrontProduct(row: ProductRow): Product {
  const categoryNames: Record<string, Product['category']> = {
    Tops: 'Tops',
    Outerwear: 'Outerwear',
    Bottoms: 'Bottoms',
    Accessories: 'Accessories',
  };

  return {
    id: Math.abs(hashCode(row.id)),
    name: row.name,
    category: categoryNames[row.categories?.name ?? ''] ?? 'Tops',
    price: row.price_bdt,
    compareAtPrice: row.compare_at_price_bdt ?? undefined,
    image: row.image_url,
    hoverImage: row.hover_image_url ?? undefined,
    color: row.color_name,
    badge: row.badge,
    description: row.description,
    sizes: row.sizes.length > 0 ? row.sizes : ['One size'],
    swatches: (row.swatches ?? []).map((swatch) => ({
      name: swatch.name,
      hex: swatch.hex,
      image: swatch.image ?? row.image_url,
    })),
    tags: (row.tags.filter((tag): tag is Product['tags'][number] =>
      tag === 'best-sellers' || tag === 'new-in' || tag === 'sale')),
  };
}

function hashCode(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) - hash + value.charCodeAt(index)) | 0;
  }
  return hash;
}

export function fetchAdminProducts(): Promise<{ data: AdminProduct[] | null; error: string | null }> {
  return new Promise((resolve) => {
    (async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, categories(name)')
        .order('created_at', { ascending: true });

      if (error) {
        resolve({ data: null, error: error.message });
        return;
      }

      const rows = (data ?? []) as unknown as ProductRow[];
      resolve({
        data: rows.map((row) => ({
          id: row.id,
          name: row.name,
          slug: row.slug,
          description: row.description,
          category_id: row.category_id,
          categoryName: row.categories?.name ?? '',
          priceBdt: row.price_bdt,
          compareAtPriceBdt: row.compare_at_price_bdt,
          stockQuantity: row.stock_quantity,
          sku: row.sku,
          imageUrl: row.image_url,
          hoverImageUrl: row.hover_image_url,
          colorName: row.color_name,
          sizes: row.sizes,
          swatches: row.swatches ?? [],
          tags: row.tags,
          isActive: row.is_active,
        })),
        error: null,
      });
    })();
  });
}

export function useProducts(): {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  isFallback: boolean;
} {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error: fetchError } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('is_active', true)
        .order('created_at', { ascending: true });

      if (cancelled) {
        return;
      }

      if (fetchError) {
        setError(fetchError.message);
        setIsFallback(true);
        setIsLoading(false);
        return;
      }

      const rows = (data ?? []) as unknown as ProductRow[];
      if (rows.length === 0) {
        setIsFallback(true);
        setIsLoading(false);
        return;
      }

      setProducts(rows.map(toStorefrontProduct));
      setIsLoading(false);
    })();

    return () => { cancelled = true; };
  }, []);

  return { products, isLoading, error, isFallback };
}
