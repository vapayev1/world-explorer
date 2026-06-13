/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { Country } from "../types";
import { getAllCountries } from "../lib/api";
import { useFavorites } from "../hooks/useFavorites";
import CountryCard from "./CountryCard";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import { Heart, Trash2, Home, ArrowRight } from "lucide-react";

export function FavoritesView() {
  const { favorites, clearFavorites, isLoaded } = useFavorites();
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllForFavorites = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCountries();
      setCountries(data);
    } catch (err: any) {
      setError("Sevimlilarni yuklashda davlatlar ma'lumotlarini olish imkoni bo'lmadi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllForFavorites();
  }, []);

  // Filter the loaded countries to find matches for favorited codes
  const favoritedCountriesList = useMemo(() => {
    if (!isLoaded || countries.length === 0) return [];
    return countries.filter((c) => favorites.includes(c.cca3.toUpperCase()));
  }, [countries, favorites, isLoaded]);

  if (loading || !isLoaded) {
    return (
      <div className="space-y-6" id="favorites-loading">
        <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl w-1/4 animate-pulse" />
        <Loading />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchAllForFavorites} />;
  }

  return (
    <div className="space-y-8" id="favorites-view">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
            <Heart className="text-rose-500 fill-rose-500 shrink-0" size={32} />
            Sevimli Davlatlar
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Siz tanlab olgan va saqlab qo'ygan davlatlar ro'yxati — jami {favoritedCountriesList.length} ta
          </p>
        </div>

        {favoritedCountriesList.length > 0 && (
          <button
            onClick={clearFavorites}
            id="clear-favorites-btn"
            className="flex items-center gap-2 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-semibold text-sm rounded-xl border border-rose-200/50 dark:border-rose-900/30 transition-all duration-200 cursor-pointer"
          >
            <Trash2 size={16} />
            Ro'yxatni tozalash
          </button>
        )}
      </div>

      {/* Grid List */}
      <div>
        {favoritedCountriesList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favoritedCountriesList.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-850/10 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-md mx-auto my-12" id="favorites-empty">
            <div className="mx-auto w-16 h-16 bg-slate-150 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-500 mb-5">
              <Heart size={28} className="stroke-current" />
            </div>
            <h3 className="text-lg font-bold text-slate-850 dark:text-slate-200">
              Hali sevimli davlat qo'shilmagan
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
              Bosh sahifadagi davlatlar kartasidagi yurakcha tugmasini bosib, sevimlilarga qo'shishingiz mumkin.
            </p>
            <a
              href="#/"
              id="empty-go-home-link"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer transition-all duration-150"
            >
              <Home size={16} />
              Bosh sahifaga o'tish
              <ArrowRight size={14} className="group-hover:translate-x-1 duration-150" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesView;
