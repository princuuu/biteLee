export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
export type Goal = 'loss' | 'maintenance' | 'gain';
export type MealSlot = 'breakfast' | 'lunch' | 'post-workout' | 'dinner';

const activityMultipliers: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  'very-active': 1.9,
};

export function calculateBMR(weight: number, height: number, age: number, gender: 'male' | 'female') {
  return gender === 'male'
    ? Math.round(10 * weight + 6.25 * height - 5 * age + 5)
    : Math.round(10 * weight + 6.25 * height - 5 * age - 161);
}

export function calculateTDEE(
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female',
  activityLevel: ActivityLevel,
) {
  const bmr = calculateBMR(weight, height, age, gender);
  return Math.round(bmr * activityMultipliers[activityLevel]);
}

export function calculateProteinNeeds(weight: number, activityLevel: ActivityLevel) {
  if (activityLevel === 'sedentary') {
    return Math.round(weight * 1.2);
  }

  if (activityLevel === 'light' || activityLevel === 'moderate') {
    return Math.round(weight * 1.6);
  }

  return Math.round(weight * 2);
}

export function calculateDailyTargets(
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female',
  activityLevel: ActivityLevel,
  goal: Goal,
) {
  const maintenance = calculateTDEE(weight, height, age, gender, activityLevel);
  const protein = calculateProteinNeeds(weight, activityLevel);

  const calorieAdjustment = goal === 'loss' ? -350 : goal === 'gain' ? 300 : 0;

  return {
    calories: Math.max(1800, maintenance + calorieAdjustment),
    protein,
  };
}

export function getMealSlot(now = new Date()): MealSlot {
  const hour = now.getHours();

  if (hour < 11) return 'breakfast';
  if (hour < 15) return 'lunch';
  if (hour < 19) return 'post-workout';
  return 'dinner';
}

export function getMealTargetsForSlot(dailyCalories: number, dailyProtein: number, now = new Date()) {
  const slot = getMealSlot(now);
  const ratios: Record<MealSlot, { calories: number; protein: number }> = {
    breakfast: { calories: 0.25, protein: 0.24 },
    lunch: { calories: 0.3, protein: 0.28 },
    'post-workout': { calories: 0.22, protein: 0.3 },
    dinner: { calories: 0.25, protein: 0.24 },
  };

  const ratio = ratios[slot];

  return {
    slot,
    label: slot === 'breakfast'
      ? 'Breakfast'
      : slot === 'lunch'
        ? 'Lunch'
        : slot === 'post-workout'
          ? 'Post-workout'
          : 'Dinner',
    caloriesTarget: Math.round(dailyCalories * ratio.calories),
    proteinTarget: Math.round(dailyProtein * ratio.protein),
  };
}
