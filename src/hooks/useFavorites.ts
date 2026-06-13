/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";

const FAVORITES_KEY = "world_explorer_favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // localStorage'dan yuklash
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Sevimlilarni yuklashda xatolik:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // favorites o'zgarganda localStorage'ga saqlash
  const toggleFavorite = useCallback((cca3: string) => {
    setFavorites((prev) => {
      const code = cca3.toUpperCase().trim();
      let updated;
      if (prev.includes(code)) {
        updated = prev.filter((item) => item !== code);
      } else {
        updated = [...prev, code];
      }
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error("Sevimlilarni saqlashda xatolik:", error);
      }
      return updated;
    });
  }, []);

  const isFavorite = useCallback((cca3: string) => {
    return favorites.includes(cca3.toUpperCase().trim());
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    try {
      localStorage.removeItem(FAVORITES_KEY);
    } catch (error) {
      console.error("Sevimlilarni o'chirishda xatolik:", error);
    }
  }, []);

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    isLoaded
  };
}
