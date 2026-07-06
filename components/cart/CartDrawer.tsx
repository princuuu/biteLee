'use client';

import { X, Plus, Minus, ArrowRight } from 'lucide-react';
import { useOrderStore, type BasketItem } from '@/store/useOrderStore';

export function CartDrawer() {
  const cartOpen = useOrderStore((state) => state.cartOpen);
  const setCartOpen = useOrderStore((state) => state.setCartOpen);
  const basket = useOrderStore((state) => state.basket);
  const dailyTargets = useOrderStore((state) => state.dailyTargets);
  const addBasketItem = useOrderStore((state) => state.addBasketItem);
  const removeOneBasketItem = useOrderStore((state) => state.removeOneBasketItem);

  if (!cartOpen) return null;

  const grouped = basket.reduce<Record<string, { item: BasketItem; qty: number }>>(
    (acc, item) => {
      if (!acc[item.id]) acc[item.id] = { item, qty: 0 };
      acc[item.id].qty += 1;
      return acc;
    },
    {}
  );

  const total = basket.reduce((sum, item) => sum + item.price, 0);
  const totalCalories = basket.reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = basket.reduce((sum, item) => sum + item.protein, 0);

  const remainingCalories = Math.max(dailyTargets.calories - totalCalories, 0);
  const remainingProtein = Math.max(dailyTargets.protein - totalProtein, 0);

  const handleCheckout = () => {
    // TODO: wire up to your actual checkout/payment flow
    console.log('Proceeding to checkout with', basket, total);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60">
      <div className="w-full max-w-lg rounded-t-[28px] border border-white/10 bg-neutral-950 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Your cart</h2>
          <button
            onClick={() => setCartOpen(false)}
            className="rounded-full p-2 text-neutral-400 hover:bg-white/5"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {basket.length === 0 ? (
          <p className="mt-6 text-sm text-neutral-400">Your cart is empty.</p>
        ) : (
          <>
            <div className="mt-4 max-h-[35vh] space-y-3 overflow-y-auto">
              {Object.values(grouped).map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-neutral-900/70 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="text-xs text-neutral-500">
                      ₹{item.price.toFixed(0)} each · {qty} {qty === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => removeOneBasketItem(item.id)}
                      className="rounded-full border border-white/10 p-1.5 text-neutral-300 hover:bg-white/5"
                      aria-label={`Remove one ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[1ch] text-center text-sm text-white">{qty}</span>
                    <button
                      onClick={() => addBasketItem(item)}
                      className="rounded-full border border-white/10 p-1.5 text-neutral-300 hover:bg-white/5"
                      aria-label={`Add another ${item.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Macro progress toward daily target — fills otherwise-empty space */}
            <div className="mt-4 rounded-2xl border border-orange-500/20 bg-orange-500/5 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-orange-300">
                Toward your daily target
              </p>
              <div className="mt-2 flex justify-between text-sm text-neutral-300">
                <span>{totalCalories} / {dailyTargets.calories} kcal</span>
                <span>{totalProtein}g / {dailyTargets.protein}g protein</span>
              </div>
              {(remainingCalories > 0 || remainingProtein > 0) && (
                <p className="mt-1 text-xs text-neutral-500">
                  {remainingCalories} kcal and {remainingProtein}g protein left to hit today's goal.
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-sm text-neutral-400">Total</span>
              <span className="text-lg font-semibold text-white">₹{total.toFixed(0)}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-orange-400"
            >
              Checkout · ₹{total.toFixed(0)}
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}