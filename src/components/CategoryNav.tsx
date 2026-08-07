import React from 'react';
import { Category } from '../types';

interface CategoryNavProps {
  categories: Category[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="sticky top-[68px] sm:top-[76px] z-20 bg-[#0F0F0F]/95 backdrop-blur-md -mx-4 px-4 sm:-mx-6 sm:px-6 py-2.5 border-b border-white/10 shadow-md">
      <div className="w-full overflow-x-auto no-scrollbar touch-pan-x">
        <div className="flex items-center gap-2 sm:gap-3 min-w-max py-0.5">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-95 ${
                  isSelected
                    ? 'bg-[#FF4E00] text-white shadow-[0_0_15px_rgba(255,78,0,0.5)] border border-[#FF4E00]'
                    : 'bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

