'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Dumbbell, Flame, MenuSquare, Sparkles, UserRound } from 'lucide-react';
import { AuthPanel } from '@/components/AuthPanel';
import { MacroStrip } from '@/components/MacroStrip';
import { MealCard } from '@/components/MealCard';
import { calculateBMR, calculateDailyTargets, calculateTDEE, getMealTargetsForSlot, type ActivityLevel, type Goal } from '@/lib/nutrition';
import { useOrderStore } from '@/store/useOrderStore';
import type { MealItem } from '@/types';

type TabKey = 'calculate' | 'menu' | 'profile';

const gymMenu: MealItem[] = [
  {
    id: 'protein-bowl',
    name: 'Protein Power Bowl',
    calories: 640,
    protein: 46,
    price: 189,
    tag: 'High protein',
  },
  {
    id: 'green-wrap',
    name: 'Lean Greens Wrap',
    calories: 510,
    protein: 34,
    price: 149,
    tag: 'Recovery fuel',
  },
  {
    id: 'salmon-plate',
    name: 'Salmon Plate',
    calories: 720,
    protein: 42,
    price: 219,
    tag: 'Omega-rich',
  },
  {
    id: 'yogurt-bowl',
    name: 'Greek Yogurt Bowl',
    calories: 430,
    protein: 30,
    price: 129,
    tag: 'Post-workout',
  },
];

export function NutritionTabs() {
  const profile = useOrderStore((state) => state.profile);
  const dailyTargets = useOrderStore((state) => state.dailyTargets);
  const basket = useOrderStore((state) => state.basket);
  const cartOpen = useOrderStore((state) => state.cartOpen);
  const setCartOpen = useOrderStore((state) => state.setCartOpen);
  const removeBasketItem = useOrderStore((state) => state.removeBasketItem);
  const resetBasket = useOrderStore((state) => state.resetBasket);
  const updateProfile = useOrderStore((state) => state.updateProfile);
  const setDailyTargets = useOrderStore((state) => state.setDailyTargets);
  const [activeTab, setActiveTab] = useState<TabKey>('calculate');

  const parsedWeight = Number(profile.weight) || 70;
  const parsedHeight = Number(profile.height) || 175;
  const parsedAge = Number(profile.age) || 28;

  const summary = useMemo(() => {
    const bmr = calculateBMR(parsedWeight, parsedHeight, parsedAge, profile.gender);
    const maintenance = calculateTDEE(parsedWeight, parsedHeight, parsedAge, profile.gender, profile.activityLevel);
    const targets = calculateDailyTargets(parsedWeight, parsedHeight, parsedAge, profile.gender, profile.activityLevel, profile.goal);

    return {
      bmr,
      maintenance,
      targetCalories: targets.calories,
      targetProtein: targets.protein,
    };
  }, [parsedAge, parsedHeight, parsedWeight, profile.activityLevel, profile.gender, profile.goal]);

  const mealTiming = useMemo(() => getMealTargetsForSlot(dailyTargets.calories, dailyTargets.protein), [dailyTargets.calories, dailyTargets.protein]);

  useEffect(() => {
    setDailyTargets({
      calories: summary.targetCalories,
      protein: summary.targetProtein,
    });
  }, [setDailyTargets, summary.targetCalories, summary.targetProtein]);

  const handleInputChange = (field: keyof typeof profile, value: string) => {
    if (field === 'height' || field === 'weight' || field === 'age') {
      updateProfile({ [field]: Number(value) || 0 });
      return;
    }

    if (field === 'gender') {
      updateProfile({ gender: value as 'male' | 'female' });
      return;
    }

    if (field === 'activityLevel') {
      updateProfile({ activityLevel: value as ActivityLevel });
      return;
    }

    if (field === 'goal') {
      updateProfile({ goal: value as Goal });
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-5 px-4 py-4 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 shadow-glow backdrop-blur">
        <div className="flex flex-col gap-5 p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-orange-400">BiteLee</p>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Gym-ready nutrition, delivered smart.
              </h1>
            </div>
            <div className="rounded-full border border-orange-500/30 bg-orange-500/10 p-3 text-orange-400">
              <Flame className="h-5 w-5" />
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <Sparkles className="h-4 w-4 text-orange-400" />
                Tailored calories, protein, and meal picks for your goals.
              </div>
              <div className="mt-4 flex items-end gap-3">
                <div className="text-4xl font-semibold text-white sm:text-5xl">{dailyTargets.calories}</div>
                <div className="pb-1 text-sm text-neutral-400">daily kcal target</div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-neutral-300">
                <Dumbbell className="h-4 w-4 text-orange-400" />
                Protein target of {dailyTargets.protein}g with smart recovery meals.
              </div>
            </div>

            <div className="rounded-2xl border border-orange-500/20 bg-orange-500/10 p-4">
              <p className="text-sm text-orange-200">Your snapshot</p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-neutral-950/70 px-3 py-2">
                  <span className="text-sm text-neutral-300">BMR</span>
                  <span className="font-semibold text-white">{summary.bmr} kcal</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-neutral-950/70 px-3 py-2">
                  <span className="text-sm text-neutral-300">Maintenance</span>
                  <span className="font-semibold text-orange-300">{summary.maintenance} kcal</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-neutral-950/70 px-3 py-2">
                  <span className="text-sm text-neutral-300">Goal</span>
                  <span className="font-semibold text-white">{profile.goal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MacroStrip />

      {cartOpen && (
        <section className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Menu cart</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Your selected meals</h2>
            </div>
            <button onClick={() => setCartOpen(false)} className="rounded-full border border-white/10 px-3 py-2 text-sm text-neutral-300">
              Close
            </button>
          </div>

          {basket.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-neutral-950/70 p-4 text-sm text-neutral-400">
              Add a meal from the menu to build your cart.
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {basket.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-neutral-950/70 px-4 py-3">
                  <div>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-sm text-neutral-400">{item.calories} kcal · {item.protein}g protein</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-orange-300">₹{item.price}</span>
                    <button onClick={() => removeBasketItem(item.id)} className="rounded-full border border-white/10 px-3 py-1 text-sm text-neutral-300">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-500/20 bg-orange-500/10 px-4 py-3">
                <div>
                  <p className="text-sm text-orange-100">Ready to checkout</p>
                  <p className="text-xl font-semibold text-white">₹{basket.reduce((sum, item) => sum + item.price, 0)}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => resetBasket()} className="rounded-full border border-white/10 px-3 py-2 text-sm text-white">
                    Clear cart
                  </button>
                  <button onClick={() => setActiveTab('profile')} className="rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white">
                    Continue to profile
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      <div className="sticky bottom-3 z-30 rounded-full border border-white/10 bg-neutral-950/90 p-1.5 shadow-lg backdrop-blur">
        <div className="grid grid-cols-3 gap-1">
          {[
            { key: 'calculate', label: 'Needs', icon: Sparkles },
            { key: 'menu', label: 'Menu', icon: MenuSquare },
            { key: 'profile', label: 'Profile', icon: UserRound },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`rounded-full px-3 py-2 text-sm transition ${activeTab === tab.key ? 'bg-orange-500 text-white' : 'text-neutral-300 hover:bg-white/10 hover:text-white'}`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'calculate' && (
        <section className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Goal setup</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Build your nutrition target</h2>
              </div>
              <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm text-orange-300">
                INR ₹
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3 text-sm text-neutral-300">
                <span className="mb-2 block text-neutral-400">Height (cm)</span>
                <input type="number" value={profile.height} onChange={(e) => handleInputChange('height', e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-white outline-none" />
              </label>
              <label className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3 text-sm text-neutral-300">
                <span className="mb-2 block text-neutral-400">Weight (kg)</span>
                <input type="number" value={profile.weight} onChange={(e) => handleInputChange('weight', e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-white outline-none" />
              </label>
              <label className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3 text-sm text-neutral-300">
                <span className="mb-2 block text-neutral-400">Age</span>
                <input type="number" value={profile.age} onChange={(e) => handleInputChange('age', e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-white outline-none" />
              </label>
              <label className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3 text-sm text-neutral-300">
                <span className="mb-2 block text-neutral-400">Gender</span>
                <select value={profile.gender} onChange={(e) => handleInputChange('gender', e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-white outline-none">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </label>
              <label className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3 text-sm text-neutral-300">
                <span className="mb-2 block text-neutral-400">Activity</span>
                <select value={profile.activityLevel} onChange={(e) => handleInputChange('activityLevel', e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-white outline-none">
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="active">Active</option>
                  <option value="very-active">Very active</option>
                </select>
              </label>
              <label className="rounded-2xl border border-white/10 bg-neutral-950/70 p-3 text-sm text-neutral-300">
                <span className="mb-2 block text-neutral-400">Goal</span>
                <select value={profile.goal} onChange={(e) => handleInputChange('goal', e.target.value)} className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-white outline-none">
                  <option value="loss">Lose weight</option>
                  <option value="maintenance">Maintain</option>
                  <option value="gain">Gain muscle</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button onClick={() => setActiveTab('menu')} className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-400">
                Order now
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="rounded-full border border-white/10 bg-neutral-950/70 px-3 py-2 text-sm text-neutral-300">
                {mealTiming.label} slot target: {mealTiming.caloriesTarget} kcal & {mealTiming.proteinTarget}g protein
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Recommended intake</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Your macro targets</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <p className="text-sm text-neutral-400">Calories</p>
                <p className="mt-2 text-3xl font-semibold text-white">{summary.targetCalories} kcal</p>
                <p className="mt-1 text-sm text-neutral-500">Based on your activity level and goal.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <p className="text-sm text-neutral-400">Protein</p>
                <p className="mt-2 text-3xl font-semibold text-white">{summary.targetProtein}g</p>
                <p className="mt-1 text-sm text-neutral-500">Ideal for muscle repair and recovery.</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-orange-500/20 bg-orange-500/10 p-4 text-sm text-orange-100">
              <p className="font-medium">How this works</p>
              <p className="mt-2 leading-6 text-orange-50/90">
                We use the Mifflin-St Jeor formula for your BMR, apply your activity multiplier for maintenance calories, and adjust your target for loss, maintenance, or muscle gain.
              </p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'menu' && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Menu</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Healthy picks for gym goers</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm text-orange-300">
                {gymMenu.length} ready meals
              </div>
              <button onClick={() => setCartOpen(true)} className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-sm text-orange-300 transition hover:bg-orange-500/20">
                View cart ({basket.length})
              </button>
              <button onClick={() => setActiveTab('menu')} className="rounded-full border border-white/10 bg-neutral-950/70 px-3 py-1 text-sm text-neutral-300 transition hover:border-orange-500/40 hover:text-orange-300">
                Order now
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {gymMenu.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>
        </section>
      )}

      {activeTab === 'profile' && (
        <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Profile</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Saved data</h2>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <p className="text-sm text-neutral-400">Body stats</p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-neutral-300">
                  <span className="rounded-full border border-white/10 px-3 py-1">{profile.height} cm</span>
                  <span className="rounded-full border border-white/10 px-3 py-1">{profile.weight} kg</span>
                  <span className="rounded-full border border-white/10 px-3 py-1">{profile.age} yrs</span>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <p className="text-sm text-neutral-400">Nutrition plan</p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-neutral-300">
                  <span className="rounded-full border border-white/10 px-3 py-1">{profile.activityLevel}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1">{profile.goal}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1">{dailyTargets.calories} kcal</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Quick actions</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Keep your plan ready</h2>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <div className="flex items-center gap-2 text-sm text-neutral-300">
                  <Flame className="h-4 w-4 text-orange-400" />
                  Updated calories and protein suggestions are shown in the header.
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <div className="flex items-center gap-2 text-sm text-neutral-300">
                  <Dumbbell className="h-4 w-4 text-orange-400" />
                  Switch to the menu tab to add a recovery meal to your basket.
                </div>
              </div>
              <AuthPanel />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
