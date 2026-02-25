"use client";

import { useMemo, useState } from "react";
import type { Food, Nutrients } from "./foods";
import { foods } from "./foods";
import { MacrosPieChart, VitaminsBarChart, MineralsBarChart } from "./components/NutritionCharts";
import { FoodPictogram } from "./components/FoodPictogram";

const nutrientFields: {
  key: keyof Nutrients;
  label: string;
  unit: string;
}[] = [
  { key: "calories", label: "Calories", unit: "kcal" },
  { key: "protein_g", label: "Protein", unit: "g" },
  { key: "carbs_g", label: "Carbohydrates", unit: "g" },
  { key: "fat_g", label: "Fat", unit: "g" },
  { key: "fiber_g", label: "Fiber", unit: "g" },
  { key: "sugar_g", label: "Sugar", unit: "g" },
  { key: "vitaminC_mg", label: "Vitamin C", unit: "mg" },
  { key: "vitaminA_µg", label: "Vitamin A", unit: "µg" },
  { key: "vitaminD_µg", label: "Vitamin D", unit: "µg" },
  { key: "vitaminE_mg", label: "Vitamin E", unit: "mg" },
  { key: "vitaminK_µg", label: "Vitamin K", unit: "µg" },
  { key: "vitaminB6_mg", label: "Vitamin B6", unit: "mg" },
  { key: "vitaminB12_µg", label: "Vitamin B12", unit: "µg" },
  { key: "folate_µg", label: "Folate", unit: "µg" },
  { key: "iron_mg", label: "Iron", unit: "mg" },
  { key: "calcium_mg", label: "Calcium", unit: "mg" },
  { key: "magnesium_mg", label: "Magnesium", unit: "mg" },
  { key: "zinc_mg", label: "Zinc", unit: "mg" },
  { key: "phosphorus_mg", label: "Phosphorus", unit: "mg" },
  { key: "selenium_µg", label: "Selenium", unit: "µg" },
  { key: "potassium_mg", label: "Potassium", unit: "mg" },
  { key: "sodium_mg", label: "Sodium", unit: "mg" },
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [weightInput, setWeightInput] = useState<string>("");

  const getFoodColor = (food: Food | null) =>
    (food?.color ?? "#0f766e") as string;

  const matches = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return [];
    return foods
      .filter((food) => food.name.toLowerCase().includes(term))
      .slice(0, 10);
  }, [searchTerm]);

  const weight = parseFloat(weightInput.replace(",", "."));
  const hasValidWeight = !Number.isNaN(weight) && weight > 0;

  const handleValidate = (food: Food) => {
    setSelectedFood(food);
    setSearchTerm(food.name);
  };

  return (
    <div className="relative flex min-h-screen items-stretch justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-sky-50 to-lime-50 font-sans text-zinc-900">
      {/* Bright fruity gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-red-400 via-orange-300 to-yellow-200 opacity-70 blur-3xl" />
        <div className="absolute -right-10 -top-32 h-72 w-72 rounded-full bg-gradient-to-br from-lime-300 via-emerald-300 to-teal-200 opacity-70 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gradient-to-tr from-sky-300 via-indigo-200 to-purple-200 opacity-60 blur-3xl" />
        <div className="absolute right-0 bottom-[-120px] h-80 w-80 rounded-full bg-gradient-to-tr from-pink-300 via-rose-200 to-amber-200 opacity-60 blur-3xl" />
      </div>

      <main className="relative z-10 flex w-full max-w-7xl flex-col gap-8 px-6 pb-16 pt-12 sm:px-10 sm:pb-20 sm:pt-16">
        {/* Title */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl">
            THE FRUITS APP
          </h1>
          <p className="mt-2 text-sm font-medium text-zinc-600 sm:text-base">
            by HUGROS
          </p>
        </div>

        {/* Two blocks side by side */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left: Search & selection card */}
          <section className="flex flex-col">
            {/* Search & selection card */}
            <div className="flex-1 rounded-3xl border border-zinc-200/80 bg-white/90 p-5 shadow-[0_18px_60px_rgba(148,163,184,0.35)] backdrop-blur-xl sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-zinc-900 sm:text-base">
                Search foods
              </h2>
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700 ring-1 ring-zinc-200">
                500+ items
              </span>
            </div>

            <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-zinc-500">
              Food
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Try “strawberry salad”, “banana”, or “Greek salad”…"
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none ring-2 ring-transparent transition focus:border-emerald-400 focus:ring-emerald-100 placeholder:text-zinc-400"
            />

            {searchTerm.trim().length > 0 && (
              <div className="mt-3 max-h-64 overflow-y-auto rounded-2xl border border-zinc-200 bg-zinc-50/80 p-2 text-sm shadow-inner">
                {matches.length === 0 ? (
                  <p className="px-2 py-3 text-xs text-zinc-500">
                    No foods found for "{searchTerm}".
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {matches.map((food) => (
                      <li
                        key={food.id}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-white"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl" role="img" aria-label={food.name}>
                            {food.name.toLowerCase().includes("apple") ? "🍎" :
                             food.name.toLowerCase().includes("banana") ? "🍌" :
                             food.name.toLowerCase().includes("orange") ? "🍊" :
                             food.name.toLowerCase().includes("strawberry") ? "🍓" :
                             food.name.toLowerCase().includes("blueberry") ? "🫐" :
                             food.name.toLowerCase().includes("salad") ? "🥗" :
                             food.name.toLowerCase().includes("potato") ? "🥔" :
                             food.name.toLowerCase().includes("onion") ? "🧅" :
                             food.name.toLowerCase().includes("carrot") ? "🥕" :
                             food.name.toLowerCase().includes("tomato") ? "🍅" :
                             food.name.toLowerCase().includes("cucumber") ? "🥒" :
                             food.name.toLowerCase().includes("broccoli") ? "🥦" :
                             food.name.toLowerCase().includes("spinach") ? "🥬" :
                             food.name.toLowerCase().includes("rice") ? "🍚" :
                             food.name.toLowerCase().includes("bread") ? "🍞" :
                             food.name.toLowerCase().includes("pasta") ? "🍝" :
                             food.name.toLowerCase().includes("chicken") ? "🍗" :
                             food.name.toLowerCase().includes("beef") ? "🥩" :
                             food.name.toLowerCase().includes("salmon") ? "🐟" :
                             food.name.toLowerCase().includes("egg") ? "🥚" :
                             food.name.toLowerCase().includes("milk") ? "🥛" :
                             food.name.toLowerCase().includes("yogurt") ? "🥛" :
                             food.name.toLowerCase().includes("cheese") ? "🧀" :
                             food.name.toLowerCase().includes("almond") ? "🥜" :
                             food.name.toLowerCase().includes("avocado") ? "🥑" :
                             food.name.toLowerCase().includes("honey") ? "🍯" :
                             food.name.toLowerCase().includes("chocolate") ? "🍫" :
                             food.name.toLowerCase().includes("coffee") ? "☕" :
                             food.name.toLowerCase().includes("tea") ? "🫖" :
                             "🍽️"}
                          </span>
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-zinc-900 sm:text-sm">
                              {food.name}
                            </span>
                            {food.category && (
                              <span className="text-[11px] text-zinc-500">
                                {food.category}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleValidate(food)}
                          className="rounded-full px-3 py-1 text-[11px] font-medium text-white shadow-sm transition hover:brightness-110"
                          style={{
                            backgroundColor: getFoodColor(food),
                          }}
                        >
                          Select
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                </div>
              )}

              <div className="mt-4 rounded-2xl border border-dashed border-zinc-200 bg-amber-50/60 p-3 text-xs text-zinc-800">
                {selectedFood && (
                  <div className="mb-3 flex items-center justify-center">
                    <FoodPictogram food={selectedFood} />
                  </div>
                )}
                <p className="font-medium text-center">
                  {selectedFood
                    ? `Food selected: ${selectedFood.name}`
                    : "You must search for a food using the search bar above."}
                </p>
                {selectedFood && (
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] text-zinc-700 shadow-sm">
                      Per‑100 g reference, scaled to your portion.
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium text-white shadow-sm"
                      style={{ backgroundColor: getFoodColor(selectedFood) }}
                    >
                      <span
                        className="inline-block h-3 w-3 rounded-full border border-white/50"
                        aria-hidden="true"
                      />
                      Food color preview
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Right: Weight + nutrition card */}
          <section className="flex flex-col">
            {selectedFood ? (
              <div className="flex-1 rounded-3xl border border-zinc-200 bg-white/90 p-5 text-sm shadow-[0_18px_60px_rgba(148,163,184,0.35)] backdrop-blur-xl sm:p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="weight"
                    className="text-xs font-semibold uppercase tracking-wide text-zinc-600"
                  >
                    Weight of {selectedFood.name} (g)
                  </label>
                  <span className="text-[11px] text-zinc-500">
                    Per 100 g baseline
                  </span>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    id="weight"
                    type="number"
                    min={0}
                    inputMode="decimal"
                    value={weightInput}
                    onChange={(event) => setWeightInput(event.target.value)}
                    placeholder="e.g. 84"
                    className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-2 ring-transparent transition focus:border-emerald-400 focus:ring-emerald-100 sm:max-w-[200px]"
                  />
                  <span className="text-xs text-zinc-500">
                    Values update instantly as you adjust the portion.
                  </span>
                </div>
              </div>

              {!hasValidWeight ? (
                <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  Enter a positive weight in grams to see the nutritional
                  breakdown for this food.
                </p>
              ) : (
                <div className="mt-5 space-y-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-sm font-semibold text-zinc-900">
                      Nutritional information
                    </h2>
                    <span className="text-xs text-zinc-500">
                      For {weight.toFixed(1)} g
                    </span>
                  </div>
                  
                  {/* Charts Section */}
                  <div className="grid grid-cols-1 gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4 sm:grid-cols-2">
                    <MacrosPieChart nutrients={selectedFood.nutrientsPer100g} weight={weight} />
                    <div className="space-y-4">
                      <VitaminsBarChart nutrients={selectedFood.nutrientsPer100g} weight={weight} />
                      <MineralsBarChart nutrients={selectedFood.nutrientsPer100g} weight={weight} />
                    </div>
                  </div>

                  {/* Detailed Nutrient List */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {nutrientFields.map(({ key, label, unit }) => {
                      const per100 = selectedFood.nutrientsPer100g[key];
                      if (per100 === undefined || per100 === null) {
                        return null;
                      }

                      const total = (per100 * weight) / 100;

                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between rounded-2xl bg-zinc-50 px-3 py-2 text-xs shadow-sm ring-1 ring-zinc-200"
                        >
                          <span className="font-medium text-zinc-800">
                            {label}
                          </span>
                          <span className="tabular-nums text-zinc-900">
                            {total.toFixed(1)} {unit}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-center rounded-3xl border border-zinc-200 bg-white/90 p-8 text-center shadow-[0_18px_60px_rgba(148,163,184,0.35)] backdrop-blur-xl">
                <p className="text-sm text-zinc-500">
                  Select a food from the left to see nutritional information
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

