/**
 * Emergency food storage calculator (Dec 2026).
 * Ready.gov says: "Store at least a several-day supply of non-perishable food. Choose foods your family will eat.
 * Remember any special dietary needs." (ready.gov/food). The Are You Ready guide says: "Keep as much non-perishable
 * food, like cans and dry goods, as your family will need to survive a major disaster." Neither names a calorie number.
 * The 2,000 calories a day default is the general-guide figure the FDA uses for nutrition advice; needs vary by age,
 * sex, height, weight and activity level. The page says so. This file does arithmetic only; it gives no medical advice.
 */
export const FOOD_SOURCES = {
  food: { name: 'Ready.gov, Food', url: 'https://www.ready.gov/food' },
  kit: { name: 'Ready.gov, Build A Kit', url: 'https://www.ready.gov/kit' },
  areYouReady: {
    name: 'Ready.gov, Are You Ready? An In-Depth Guide to Citizen Preparedness',
    url: 'https://www.ready.gov/sites/default/files/2021-11/are-you-ready-guide.pdf',
  },
  calories: { name: 'FDA, Calories on the Nutrition Facts label', url: 'https://www.fda.gov/food/nutrition-facts-label/calories-nutrition-facts-label' },
} as const;

/** FDA general guide for nutrition advice. Not a personal target. */
export const FOOD_DEFAULT_CALORIES = 2000;
export const FOOD_MIN_CALORIES = 800;
export const FOOD_MAX_CALORIES = 5000;
export const FOOD_MIN_DAYS = 1;
export const FOOD_MAX_DAYS = 365;
export const FOOD_MAX_PEOPLE = 50;

/**
 * Maker-listed ready-made kits (My Patriot Supply / Ready Hour pages, checked Nov 27, 2026): each lists
 * "2,000+ calories a day for one person" for the number of days below. Used only to say how many of a kit the
 * plan roughly equals, rounded up. Check the product page for the current contents.
 */
export const FOOD_KIT_REFERENCE = [
  { id: 'my-patriot-supply-2-week-food', label: '2-week kit', days: 14, caloriesPerDay: 2000 },
  { id: 'my-patriot-supply-4-week-food', label: '4-week kit', days: 28, caloriesPerDay: 2000 },
  { id: 'my-patriot-supply-3-month-food', label: '3-month kit', days: 90, caloriesPerDay: 2000 },
] as const;

const clampInt = (v: unknown, min: number, max: number, fallback: number) => {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
};

export function foodPlan(people: unknown, days: unknown, caloriesPerPerson?: unknown) {
  const p = clampInt(people, 1, FOOD_MAX_PEOPLE, 1);
  const d = clampInt(days, FOOD_MIN_DAYS, FOOD_MAX_DAYS, 3);
  const c = clampInt(caloriesPerPerson, FOOD_MIN_CALORIES, FOOD_MAX_CALORIES, FOOD_DEFAULT_CALORIES);
  const perDay = p * c;
  return { people: p, days: d, caloriesPerPerson: c, perDay, total: perDay * d, personDays: p * d };
}

/** How many of a maker-listed kit roughly cover the plan's total calories (rounded up). */
export function kitsNeeded(total: number, kitDays: number, kitCaloriesPerDay: number) {
  return Math.max(1, Math.ceil(total / (kitDays * kitCaloriesPerDay)));
}
