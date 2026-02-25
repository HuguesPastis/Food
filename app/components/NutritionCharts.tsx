"use client";

import type { Nutrients } from "../foods";

interface NutritionChartsProps {
  nutrients: Nutrients;
  weight: number;
}

function createArcPath(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number
): string {
  const start = {
    x: centerX + radius * Math.cos((startAngle * Math.PI) / 180),
    y: centerY + radius * Math.sin((startAngle * Math.PI) / 180),
  };
  const end = {
    x: centerX + radius * Math.cos((endAngle * Math.PI) / 180),
    y: centerY + radius * Math.sin((endAngle * Math.PI) / 180),
  };
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${centerX} ${centerY} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y} Z`;
}

export function MacrosPieChart({ nutrients, weight }: NutritionChartsProps) {
  const protein = (nutrients.protein_g * weight) / 100;
  const carbs = (nutrients.carbs_g * weight) / 100;
  const fat = (nutrients.fat_g * weight) / 100;
  const total = protein + carbs + fat;

  if (total === 0) return null;

  const proteinPercent = (protein / total) * 100;
  const carbsPercent = (carbs / total) * 100;
  const fatPercent = (fat / total) * 100;

  const centerX = 70;
  const centerY = 70;
  const radius = 60;
  const innerRadius = 40;

  // Start from -90 degrees (top)
  const startAngle = -90;
  const proteinAngle = (proteinPercent / 100) * 360;
  const carbsAngle = (carbsPercent / 100) * 360;
  const fatAngle = (fatPercent / 100) * 360;

  const proteinStart = startAngle;
  const proteinEnd = proteinStart + proteinAngle;
  const carbsStart = proteinEnd;
  const carbsEnd = carbsStart + carbsAngle;
  const fatStart = carbsEnd;
  const fatEnd = fatStart + fatAngle;

  return (
    <div className="flex flex-col items-center gap-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
        Macronutrients
      </h3>
      <div className="relative">
        <svg width="140" height="140" viewBox="0 0 140 140">
          {/* Protein */}
          <path
            d={createArcPath(centerX, centerY, radius, proteinStart, proteinEnd)}
            fill="#3b82f6"
            className="transition-all duration-500"
          />
          <path
            d={createArcPath(centerX, centerY, innerRadius, proteinStart, proteinEnd)}
            fill="white"
            className="transition-all duration-500"
          />
          {/* Carbs */}
          <path
            d={createArcPath(centerX, centerY, radius, carbsStart, carbsEnd)}
            fill="#10b981"
            className="transition-all duration-500"
          />
          <path
            d={createArcPath(centerX, centerY, innerRadius, carbsStart, carbsEnd)}
            fill="white"
            className="transition-all duration-500"
          />
          {/* Fat */}
          <path
            d={createArcPath(centerX, centerY, radius, fatStart, fatEnd)}
            fill="#f59e0b"
            className="transition-all duration-500"
          />
          <path
            d={createArcPath(centerX, centerY, innerRadius, fatStart, fatEnd)}
            fill="white"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-lg font-bold text-zinc-900">
              {total.toFixed(1)}
            </div>
            <div className="text-[10px] text-zinc-500">g total</div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3 text-[10px]">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-blue-500" />
          <span className="text-zinc-700">
            Protein: {protein.toFixed(1)}g ({proteinPercent.toFixed(0)}%)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-emerald-500" />
          <span className="text-zinc-700">
            Carbs: {carbs.toFixed(1)}g ({carbsPercent.toFixed(0)}%)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="text-zinc-700">
            Fat: {fat.toFixed(1)}g ({fatPercent.toFixed(0)}%)
          </span>
        </div>
      </div>
    </div>
  );
}

export function VitaminsBarChart({ nutrients, weight }: NutritionChartsProps) {
  const vitamins = [
    { key: "vitaminC_mg" as const, label: "C", color: "#ef4444" },
    { key: "vitaminA_µg" as const, label: "A", color: "#f59e0b" },
    { key: "vitaminD_µg" as const, label: "D", color: "#eab308" },
    { key: "vitaminE_mg" as const, label: "E", color: "#10b981" },
    { key: "vitaminK_µg" as const, label: "K", color: "#3b82f6" },
    { key: "vitaminB6_mg" as const, label: "B6", color: "#8b5cf6" },
    { key: "vitaminB12_µg" as const, label: "B12", color: "#ec4899" },
    { key: "folate_µg" as const, label: "Folate", color: "#06b6d4" },
  ].filter((v) => nutrients[v.key] !== undefined && nutrients[v.key] !== null);

  if (vitamins.length === 0) return null;

  const maxValue = Math.max(
    ...vitamins.map((v) => (nutrients[v.key]! * weight) / 100)
  );

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
        Vitamins
      </h3>
      <div className="space-y-2">
        {vitamins.map((vitamin) => {
          const value = (nutrients[vitamin.key]! * weight) / 100;
          const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
          return (
            <div key={vitamin.key} className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-medium text-zinc-700">
                  Vit. {vitamin.label}
                </span>
                <span className="tabular-nums text-zinc-600">{value.toFixed(1)}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: vitamin.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MineralsBarChart({ nutrients, weight }: NutritionChartsProps) {
  const minerals = [
    { key: "iron_mg" as const, label: "Iron", color: "#dc2626" },
    { key: "calcium_mg" as const, label: "Calcium", color: "#fbbf24" },
    { key: "magnesium_mg" as const, label: "Magnesium", color: "#10b981" },
    { key: "zinc_mg" as const, label: "Zinc", color: "#3b82f6" },
    { key: "phosphorus_mg" as const, label: "Phosphorus", color: "#8b5cf6" },
    { key: "selenium_µg" as const, label: "Selenium", color: "#ec4899" },
    { key: "potassium_mg" as const, label: "Potassium", color: "#f59e0b" },
    { key: "sodium_mg" as const, label: "Sodium", color: "#06b6d4" },
  ].filter((m) => nutrients[m.key] !== undefined && nutrients[m.key] !== null);

  if (minerals.length === 0) return null;

  const maxValue = Math.max(
    ...minerals.map((m) => (nutrients[m.key]! * weight) / 100)
  );

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
        Minerals
      </h3>
      <div className="space-y-2">
        {minerals.map((mineral) => {
          const value = (nutrients[mineral.key]! * weight) / 100;
          const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
          return (
            <div key={mineral.key} className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-medium text-zinc-700">{mineral.label}</span>
                <span className="tabular-nums text-zinc-600">{value.toFixed(1)}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: mineral.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
