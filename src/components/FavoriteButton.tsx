/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";

interface FavoriteButtonProps {
  cca3: string;
  countryName?: string;
  className?: string;
  showText?: boolean;
}

export function FavoriteButton({ cca3, className = "", showText = false }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(cca3);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(cca3);
  };

  return (
    <button
      onClick={handleClick}
      id={`fav-btn-${cca3}`}
      aria-label={`${active ? "Sevimlilardan o'chirish" : "Sevimlilarga qo'shish"}`}
      className={`group flex items-center justify-center gap-2 p-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
        active
          ? "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-450 hover:bg-rose-100 dark:hover:bg-rose-900/40"
          : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-rose-500"
      } ${className}`}
    >
      <Heart
        size={20}
        className={`transition-transform duration-200 group-hover:scale-110 ${
          active ? "fill-rose-600 dark:fill-rose-450 stroke-rose-600 dark:stroke-rose-450" : "stroke-current"
        }`}
      />
      {showText && (
        <span className="text-sm font-medium">
          {active ? "Sevimlilardan o'chirish" : "Sevimlilarga qo'shish"}
        </span>
      )}
    </button>
  );
}

export default FavoriteButton;
