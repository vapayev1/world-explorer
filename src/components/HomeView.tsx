/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useTransition } from "react";
import { Country } from "../types";
import { getAllCountries } from "../lib/api";
import CountryCard from "./CountryCard";
import SearchBar from "./SearchBar";
import RegionFilter from "./RegionFilter";
import SortDropdown from "./SortDropdown";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import useDebounce from "../hooks/useDebounce";
import { Globe, RefreshCw } from "lucide-react";

export function HomeView() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // States for interactive filter controllers
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [, startTransition] = useTransition();

  // Debounced query value to prevent lagging while typing rapidly
  const debouncedSearch = useDebounce(searchQuery, 250);

  // Fetch standard data on mount
  const fetchCountries = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCountries();
      setCountries(data);
    } catch (err: any) {
      setError(
        err?.message || "Davlatlarni yuklashda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  // Compute actual filtered and sorted lists
  const filteredAndSortedCountries = useMemo(() => {
    let result = [...countries];

    // 1. Filter by region
    if (selectedRegion !== "all") {
      result = result.filter(
        (c) => c.region.toLowerCase() === selectedRegion.toLowerCase()
      );
    }

    // 2. Filter by search query (including native official/com name and CCA3)
    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase().trim();
      result = result.filter((c) => {
        const commonName = c.name.common.toLowerCase();
        const officialName = c.name.official.toLowerCase();
        const cca3Code = c.cca3.toLowerCase();
        const capitalCity = c.capital ? c.capital.join(" ").toLowerCase() : "";
        return (
          commonName.includes(query) ||
          officialName.includes(query) ||
          cca3Code.includes(query) ||
          capitalCity.includes(query)
        );
      });
    }

    // 3. Apply sorting behavior
    result.sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.name.common.localeCompare(b.name.common);
        case "name-desc":
          return b.name.common.localeCompare(a.name.common);
        case "pop-desc":
          return b.population - a.population;
        case "pop-asc":
          return a.population - b.population;
        case "area-desc":
          return (b.area || 0) - (a.area || 0);
        case "area-asc":
          return (a.area || 0) - (b.area || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [countries, selectedRegion, debouncedSearch, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedRegion("all");
    setSortBy("name-asc");
  };

  if (loading) {
    return (
      <div className="space-y-8" id="home-view-loading">
        <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-2xl w-1/3 animate-pulse" />
        <Loading />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchCountries} />;
  }

  return (
    <div className="space-y-8" id="home-view-content">
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
            <Globe className="text-blue-600 dark:text-blue-400 rotate-12" size={32} />
            Dunyo Davlatlari
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Global ma'lumotlar manbai — jami {countries.length} ta mustaqil davlat
          </p>
        </div>

        <button
          onClick={fetchCountries}
          id="refresh-all-btn"
          className="self-start md:self-auto flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-755 rounded-xl cursor-pointer shadow-sm transition-all"
        >
          <RefreshCw size={12} />
          Yangilash
        </button>
      </div>

      {/* Control Hub (Search, Filter, Sort) */}
      <div className="bg-slate-50 dark:bg-slate-800/35 p-5 md:p-6 rounded-2xl border border-slate-110 dark:border-slate-700/40 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <SearchBar value={searchQuery} onChange={(v) => startTransition(() => setSearchQuery(v))} />
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>

        <div className="pt-2 border-t border-slate-200/50 dark:border-slate-700/50">
          <RegionFilter selected={selectedRegion} onChange={setSelectedRegion} />
        </div>
      </div>

      {/* Grid List */}
      <div>
        {filteredAndSortedCountries.length > 0 ? (
          <div>
            <div className="flex items-center justify-between mb-5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <span>Natija: {filteredAndSortedCountries.length} ta davlat</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredAndSortedCountries.map((c) => (
                <CountryCard key={c.cca3} country={c} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-white dark:bg-slate-800/20 border border-dashed border-slate-200 dark:border-slate-700/60 rounded-3xl p-8 max-w-md mx-auto my-12 shadow-sm">
            <span className="text-4xl">🔍</span>
            <h3 className="text-lg font-bold text-slate-750 dark:text-slate-200 mt-4">
              Hech qanday davlat topilmadi
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-450 mt-2">
              Kiritilgan qidiruv so'rovi yoki tanlangan mintaqaga mos ma'lumot mavjud emas.
            </p>
            <button
              onClick={resetFilters}
              id="reset-filter-btn"
              className="mt-6 px-4.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm shadow-md hover:shadow-blue-500/20 cursor-pointer transition-all"
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeView;
