'use client';

import { Plus, Minus, Check } from 'lucide-react';
import { useState } from 'react';
import { getMealTargetsForSlot } from '@/lib/nutrition';
import { useOrderStore, type BasketItem } from '@/store/useOrderStore';
import { type MealItem } from '@/types';

export function MealCard({ meal }: { meal: MealItem }) {
  const addBasketItem = useOrderStore((state) => state.addBasketItem);
  const removeOneBasketItem = useOrderStore((state) => state.removeOneBasketItem);
  const setCartOpen = useOrderStore((state) => state.setCartOpen);
  const dailyTargets = useOrderStore((state) => state.dailyTargets);
  const basket = useOrderStore((state) => state.basket);

  const [justAdded, setJustAdded] = useState(false);

  const timing = getMealTargetsForSlot(dailyTargets.calories, dailyTargets.protein);
  const quantity = basket.filter((item) => item.id === meal.id).length;

  const handleAdd = () => {
    const item: BasketItem = {
      id: meal.id,
      name: meal.name,
      calories: meal.calories,
      protein: meal.protein,
      price: meal.price,
    };

    addBasketItem(item);
    setCartOpen(true);

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  const handleRemoveOne = () => {
    removeOneBasketItem(meal.id);
  };

  return (
    <article className="rounded-[24px] border border-white/10 bg-neutral-900/70 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-orange-400">{meal.tag}</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{meal.name}</h3>
        </div>

        {quantity > 0 ? (
          <div className="flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-1 py-1">
            <button
              onClick={handleRemoveOne}
              className="rounded-full p-1.5 text-orange-300 transition hover:bg-orange-500/20"
              aria-label={`Remove one ${meal.name}`}
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[1ch] text-center text-sm font-semibold text-white">
              {quantity}
            </span>
            <button
              onClick={handleAdd}
              className="rounded-full p-1.5 text-orange-300 transition hover:bg-orange-500/20"
              aria-label={`Add another ${meal.name}`}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className="rounded-full border border-orange-500/40 bg-orange-500/10 p-2 text-orange-300 transition hover:bg-orange-500/20"
            aria-label={`Add ${meal.name}`}
          >
            {justAdded ? (
              <Check className="h-4 w-4 text-green-400" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      <div className="mt-3 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-orange-300">
        {timing.label} target · {timing.caloriesTarget} kcal / {timing.proteinTarget}g
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Calories</p>
          <p className="mt-1 text-xl font-semibold text-white">{meal.calories} kcal</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Protein</p>
          <p className="mt-1 text-xl font-semibold text-white">{meal.protein}g</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-neutral-400">Ideal for {timing.label.toLowerCase()} and recovery.</p>
        <div className="rounded-full border border-white/10 bg-neutral-950/70 px-3 py-1 text-sm text-neutral-300">
          ₹{meal.price.toFixed(0)}
        </div>
      </div>
    </article>
  );
}