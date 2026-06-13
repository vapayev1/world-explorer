/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Country } from "../types";
import { formatNumber, formatCapital } from "../utils/formatters";
import FavoriteButton from "./FavoriteButton";
import { Globe, Users, Landmark } from "lucide-react";

interface CountryCardProps {
  key?: React.Key | string;
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  const { cca3, flags, name, capital, population, region } = country;

  return (
    <div
      id={`country-card-${cca3}`}
      className="group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-700/50 flex flex-col h-full transform hover:-translate-y-1.5 transition-all duration-300"
    >
      {/* Favorite Button on top of flag */}
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton cca3={cca3} countryName={name.common} />
      </div>

      <a href={`#/country/${cca3.toLowerCase()}`} className="flex flex-col h-full cursor-pointer flex-1">
        {/* Cover Flag */}
        <div className="relative w-full h-44 overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0 border-b border-slate-50 dark:border-slate-800">
          <img
            src={flags.png}
            alt={flags.alt || `${name.common} davlati bayrog'i`}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Info */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-start gap-1 pb-1">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg leading-tight line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {name.common}
              </h3>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/45 px-2 py-0.5 rounded">
                {cca3}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs text-medium">
                <Users size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
                <span className="text-slate-400 dark:text-slate-500 font-semibold w-14 uppercase tracking-wider text-[10px]">Aholi:</span>
                <span className="font-semibold text-slate-750 dark:text-slate-200 truncate">{formatNumber(population)}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs text-medium">
                <Globe size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
                <span className="text-slate-400 dark:text-slate-500 font-semibold w-14 uppercase tracking-wider text-[10px]">Mintaqa:</span>
                <span className="font-medium text-slate-750 dark:text-slate-200 truncate">{region}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs text-medium">
                <Landmark size={14} className="text-slate-400 dark:text-slate-500 shrink-0" />
                <span className="text-slate-400 dark:text-slate-500 font-semibold w-14 uppercase tracking-wider text-[10px]">Poytaxt:</span>
                <span className="font-medium text-slate-750 dark:text-slate-200 truncate">{formatCapital(capital)}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              Batafsil ma'lumot
            </span>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 group-hover:translate-x-1 duration-150 transition-transform">
              Batafsil &rarr;
            </span>
          </div>
        </div>
      </a>
    </div>
  );
}

export default CountryCard;
