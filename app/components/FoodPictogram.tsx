"use client";

import type { Food } from "../foods";

const foodEmojis: Record<string, string> = {
  // Fruits
  apple: "🍎",
  banana: "🍌",
  orange: "🍊",
  strawberry: "🍓",
  blueberry: "🫐",
  avocado: "🥑",
  // Vegetables
  potato: "🥔",
  onion: "🧅",
  carrot: "🥕",
  tomato: "🍅",
  cucumber: "🥒",
  broccoli: "🥦",
  spinach: "🥬",
  // Grains
  rice: "🍚",
  bread: "🍞",
  pasta: "🍝",
  oats: "🌾",
  // Proteins
  chicken: "🍗",
  beef: "🥩",
  pork: "🥓",
  salmon: "🐟",
  cod: "🐟",
  shrimp: "🦐",
  egg: "🥚",
  // Dairy
  milk: "🥛",
  yogurt: "🥛",
  cheddar: "🧀",
  // Nuts & Legumes
  almonds: "🥜",
  walnuts: "🌰",
  lentils: "🫘",
  chickpeas: "🫘",
  tofu: "🧈",
  // Salads
  salad: "🥗",
  greek: "🥗",
  caesar: "🥗",
  coleslaw: "🥗",
  // Other
  olive: "🫒",
  butter: "🧈",
  honey: "🍯",
  chocolate: "🍫",
  coffee: "☕",
  tea: "🫖",
  cola: "🥤",
};

export function FoodPictogram({ food }: { food: Food }) {
  const name = food.name.toLowerCase();
  
  // Try to match food name to emoji
  let emoji = "🍽️"; // default
  
  for (const [key, value] of Object.entries(foodEmojis)) {
    if (name.includes(key)) {
      emoji = value;
      break;
    }
  }
  
  // Special cases
  if (name.includes("salad")) {
    if (name.includes("greek")) emoji = "🥗";
    else if (name.includes("caesar")) emoji = "🥗";
    else if (name.includes("fruit")) emoji = "🍓";
    else emoji = "🥗";
  } else if (name.includes("rice")) {
    if (name.includes("brown")) emoji = "🌾";
    else emoji = "🍚";
  } else if (name.includes("bread")) {
    if (name.includes("whole")) emoji = "🍞";
    else emoji = "🍞";
  }

  return (
    <div className="flex items-center justify-center">
      <span className="text-6xl" role="img" aria-label={food.name}>
        {emoji}
      </span>
    </div>
  );
}
