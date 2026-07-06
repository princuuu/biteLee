'use client';

import { ShoppingBag } from 'lucide-react';
import { useOrderStore } from '@/store/useOrderStore';

export function CartButton() {
  const basket = useOrderStore((state) => state.basket);
  const setCartOpen = useOrderStore((state) => state.setCartOpen);

  if (basket.length === 0) return null;

  return (
    <button
      onClick={() => setCartOpen(true)}
      className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500 px-5 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
    >
      <ShoppingBag className="h-4 w-4" />
      View cart · {basket.length} {basket.length === 1 ? 'item' : 'items'}
    </button>
  );
}