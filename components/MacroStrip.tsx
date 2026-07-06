'use client';

import { useMemo } from 'react';
import { ArrowUpRight, CircleDollarSign, Dumbbell } from 'lucide-react';
import { useOrderStore } from '@/store/useOrderStore';

export function MacroStrip() {
  const basket = useOrderStore((state) => state.basket);
  const dailyTargets = useOrderStore((state) => state.dailyTargets);

  const totals = useMemo(() => {
    return basket.reduce(
      (acc, item) => {
        acc.calories += item.calories;
        acc.protein += item.protein;
        acc.price += item.price;
        return acc;
      },
      { calories: 0, protein: 0, price: 0 },
    );
  }, [basket]);

  const caloriesProgress = Math.min(100, Math.round((totals.calories / Math.max(dailyTargets.calories, 1)) * 100));
  const proteinProgress = Math.min(100, Math.round((totals.protein / Math.max(dailyTargets.protein, 1)) * 100));
  const remainingCalories = Math.max(0, dailyTargets.calories - totals.calories);
  const remainingProtein = Math.max(0, dailyTargets.protein - totals.protein);

  return (
    <section className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-4 shadow-glow backdrop-blur">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">Macro strip</p>
          <h3 className="mt-1 text-lg font-semibold text-white">Live nutrition snapshot</h3>
        </div>
        <div className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-sm text-orange-300">
          Delivery ready
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3">
          <div className="flex items-center gap-2 text-sm text-neutral-400">
            <Dumbbell className="h-4 w-4 text-orange-400" />
            Calories
          </div>
          <div className="mt-2 text-3xl font-semibold text-white">{totals.calories}</div>
          <div className="text-sm text-neutral-500">of {dailyTargets.calories}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3">
          <div className="flex items-center gap-2 text-sm text-neutral-400">
            <ArrowUpRight className="h-4 w-4 text-orange-400" />
            Protein
          </div>
          <div className="mt-2 text-3xl font-semibold text-white">{totals.protein}g</div>
          <div className="text-sm text-neutral-500">of {dailyTargets.protein}g</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3">
          <div className="flex items-center gap-2 text-sm text-neutral-400">
            <CircleDollarSign className="h-4 w-4 text-orange-400" />
            Basket total
          </div>
          <div className="mt-2 text-3xl font-semibold text-white">₹{totals.price.toFixed(0)}</div>
          <div className="text-sm text-neutral-500">Fast checkout</div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
        <div className="flex items-center justify-between text-sm text-neutral-300">
          <span>Added to today</span>
          <span>{totals.calories} kcal / {totals.protein}g protein</span>
        </div>
        <div className="mt-3 space-y-2">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-neutral-400">
              <span>Calories</span>
              <span>{caloriesProgress}% of target</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-orange-500" style={{ width: `${caloriesProgress}%` }} />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-neutral-400">
              <span>Protein</span>
              <span>{proteinProgress}% of target</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${proteinProgress}%` }} />
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm text-neutral-400">
          {remainingCalories > 0 ? `${remainingCalories} kcal and ${remainingProtein}g protein remain for today.` : 'Your daily calories and protein are covered.'}
        </p>
      </div>
    </section>
  );
}
