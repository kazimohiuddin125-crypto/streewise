import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'streetwise-wishlist';

function readStoredWishlist(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((entry): entry is number => typeof entry === 'number') : [];
  } catch {
    return [];
  }
}

export function useWishlist(): {
  wishlist: number[];
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
} {
  const [wishlist, setWishlist] = useState<number[]>(readStoredWishlist);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // storage unavailable (private mode) — wishlist simply won't persist
    }
  }, [wishlist]);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]);
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist],
  );

  return { wishlist, toggleWishlist, isWishlisted };
}
