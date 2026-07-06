import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ActivityLevel, Goal } from '@/lib/nutrition';

export type BasketItem = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  price: number;
};

type DailyTargets = {
  calories: number;
  protein: number;
};

type Profile = {
  height: number;
  weight: number;
  age: number;
  gender: 'male' | 'female';
  activityLevel: ActivityLevel;
  goal: Goal;
};

type OrderStore = {
  dailyTargets: DailyTargets;
  profile: Profile;
  basket: BasketItem[];
  cartOpen: boolean;
  addBasketItem: (item: BasketItem) => void;
  removeBasketItem: (id: string) => void;
  removeOneBasketItem: (id: string) => void;
  resetBasket: () => void;
  updateProfile: (patch: Partial<Profile>) => void;
  setDailyTargets: (targets: DailyTargets) => void;
  setCartOpen: (open: boolean) => void;
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      dailyTargets: {
        calories: 2240,
        protein: 165,
      },
      profile: {
        height: 175,
        weight: 70,
        age: 28,
        gender: 'male',
        activityLevel: 'moderate', // Adjusted to match typical ActivityLevel types
        goal: 'gain',
      },
      basket: [],
      cartOpen: false,
      addBasketItem: (item) =>
        set((state) => ({
          basket: [...state.basket, item],
        })),
      removeBasketItem: (id) =>
        set((state) => ({
          basket: state.basket.filter((item) => item.id !== id),
        })),
      removeOneBasketItem: (id) =>
        set((state) => {
          const index = state.basket.findIndex((item) => item.id === id);
          if (index === -1) return {};
          const next = [...state.basket];
          next.splice(index, 1);
          return { basket: next };
        }),
      resetBasket: () => set({ basket: [] }),
      updateProfile: (patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            ...patch,
          },
        })),
      setDailyTargets: (targets) => set({ dailyTargets: targets }),
      setCartOpen: (open) => set({ cartOpen: open }),
    }),
    {
      name: 'bitelee-order-storage', // Unique key for localStorage
    }
  )
);
