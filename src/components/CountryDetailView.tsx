/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Country } from "../types";
import { getCountryByCode, getAllCountries } from "../lib/api";
import { formatNumber, formatArea, formatCurrencies, formatLanguages, formatCapital } from "../utils/formatters";
import StatCard from "./StatCard";
import BorderCountry from "./BorderCountry";
import FavoriteButton from "./FavoriteButton";
import ErrorMessage from "./ErrorMessage";
import { ArrowLeft, Users, Landmark, Globe, Compass, Ruler, LandmarkIcon, Languages, Globe2, Clock, LandmarkIcon as CapitalIcon } from "lucide-react";

interface CountryDetailViewProps {
  cca3: string;
}

export function CountryDetailView({ cca3 }: CountryDetailViewProps) {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allCountries, setAllCountries] = useState<Country[]>([]); // To resolve border full names if available

  // Fetch the active country
  const loadDetailData = async () => {
    if (!cca3) return;
    setLoading(true);
    setError(null);
    try {
      const activeCode = cca3.toUpperCase().trim();
      const countryData = await getCountryByCode(activeCode);
      setCountry(countryData);
      
      // Attempt to load all countries as a lexicon for bordering codes if empty
      if (allCountries.length === 0) {
        try {
          const allData = await getAllCountries();
          setAllCountries(allData);
        } catch {
          // ignore silent lookup failures
        }
      }
    } catch (err: any) {
      setError(
        err?.message || "Ushbu davlat haqidagi ma'lumotlarni yuklab bo'lmadi."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetailData();
  }, [cca3]);

  // Set the browser tab title as a bonus
  useEffect(() => {
    if (country) {
      document.title = `${country.name.common} | WorldExplorer`;
    }
    return () => {
      document.title = "WorldExplorer";
    };
  }, [country]);

  // Translate border list from code to common name
  const resolveBorderName = (code: string): string => {
    const match = allCountries.find((c) => c.cca3 === code.toUpperCase().trim());
    return match ? match.name.common : code;
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto py-8 animate-pulse" id="details-loading">
        <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-xl w-24 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-[340px] bg-slate-200 dark:bg-slate-700 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl w-3/4" />
            <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded-lg w-1/2" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl" />
              <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl" />
              <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl" />
              <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="max-w-5xl mx-auto py-8" id="details-error">
        <a 
          href="#/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Orqaga
        </a>
        <ErrorMessage message={error || "Bunday davlat topilmadi."} onRetry={loadDetailData} />
      </div>
    );
  }

  const {
    name,
    flags,
    population,
    area,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
    tld,
    timezones,
    continents,
    cca3: countryCca3
  } = country;

  return (
    <div className="max-w-5xl mx-auto py-6 space-y-10" id={`details-view-${countryCca3}`}>
      {/* Back navigation & Action Row */}
      <div className="flex items-center justify-between gap-4">
        <a
          href="#/"
          id="back-to-home-link"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 border border-slate-250/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft size={16} />
          Bosh sahifaga qaytish
        </a>

        {/* Favorite Button on Detail View Header */}
        <FavoriteButton cca3={countryCca3} className="px-4 py-2 text-sm" showText />
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column Flag image */}
        <div className="lg:col-span-5 w-full">
          <div className="relative bg-white dark:bg-slate-800 p-3 rounded-3xl shadow-md border border-slate-110 dark:border-slate-700/50 overflow-hidden group">
            <img
              src={flags.svg || flags.png}
              alt={flags.alt || `${name.common} bayrog'i`}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[360px] object-contain rounded-2xl mx-auto shadow-sm transition-transform duration-300 group-hover:scale-102"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">
            <span>Yarim shar kodlari:</span>
            <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300">
              {countryCca3}
            </span>
          </div>
        </div>

        {/* Right Column Core Stats */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">
              {name.common}
            </h1>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-450 mt-1.5 italic">
              Rasmiy nomi: {name.official}
            </p>
          </div>

          {/* Stats Bento Grid Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard
              icon={<Users size={20} />}
              label="Aholi"
              value={formatNumber(population)}
            />
            <StatCard
              icon={<Ruler size={20} />}
              label="Maydon"
              value={formatArea(area)}
            />
            <StatCard
              icon={<CapitalIcon size={20} />}
              label="Poytaxt"
              value={formatCapital(capital)}
            />
            <StatCard
              icon={<Globe2 size={20} />}
              label="Mintaqa / Sub-mintaqa"
              value={`${region}${subregion ? ` / ${subregion}` : ""}`}
            />
            <StatCard
              icon={<Languages size={20} />}
              label="Tillar"
              value={formatLanguages(languages)}
            />
            <StatCard
              icon={<Landmark size={20} />}
              label="Valyutalar"
              value={formatCurrencies(currencies)}
            />
          </div>

          {/* Minor Meta list */}
          <div className="bg-slate-50 dark:bg-slate-800/20 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/40 text-xs space-y-3">
            <div className="flex justify-between py-1 border-b border-slate-200/40 dark:border-slate-700/30">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Top-Level Domain (TLD):</span>
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                {tld && tld.length > 0 ? tld.join(", ") : "Mavjud emas"}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/40 dark:border-slate-700/30">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Vaqt mintaqalari:</span>
              <span className="font-medium text-slate-700 dark:text-slate-300 text-right">
                {timezones && timezones.length > 0 ? timezones.slice(0, 3).join(", ") : "Noma'lum"}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Qit'alar:</span>
              <span className="font-medium text-slate-705 dark:text-slate-300">
                {continents && continents.length > 0 ? continents.join(", ") : "Noma'lum"}
              </span>
            </div>
          </div>

          {/* Border Countries Badge list */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
              Chegaradosh Davlatlar:
            </h3>
            {borders && borders.length > 0 ? (
              <div className="flex flex-wrap gap-2" id="border-badges-container">
                {borders.map((borderCode) => (
                  <BorderCountry
                    key={borderCode}
                    code={borderCode}
                    name={resolveBorderName(borderCode)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-450 dark:text-slate-500 italic pb-1">
                Tinch okeanidagi orollar kabi chegaradosh davlatlari mavjud emas.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountryDetailView;
