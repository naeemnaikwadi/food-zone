import React from "react";
import { Utensils, Coffee, Pizza, Sandwich, IceCream, Beer } from "lucide-react";

// Map categories to icons
const categoryIcons = {
  All: Utensils,
  Coffee: Coffee,
  Pizza: Pizza,
  Burger: Sandwich,
  Dessert: IceCream,
  Drinks: Beer,
};

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-col space-y-2">
      {categories.map((category) => {
        const Icon = categoryIcons[category] || Utensils;
        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-left
              transition-all duration-300
              ${
                selectedCategory === category
                  ? "bg-yellow-500 text-black  shadow-md scale-[1.02]"
                  : "bg-gray-100 text-gray-700 hover:bg-yellow-100"
              }
            `}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm sm:text-base">{category}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
