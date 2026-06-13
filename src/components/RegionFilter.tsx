/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface RegionFilterProps {
  selected: string;
  onChange: (region: string) => void;
}

const REGIONS = [
  { value: "all", label: "Barchasi" },
  { value: "africa", label: "Afrika" },
  { value: "americas", label: "Amerika" },
  { value: "asia", label: "Osiyo" },
  { value: "europe", label: "Yevropa" },
  { value: "oceania", label: "Okeaniya" }
];

export function RegionFilter({ selected, onChange }: RegionFilterProps) {
  return (
    <div className="w-full" id="region-filter-wrapper">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-2 md:block hidden">
          Mintaqalar:
        </span>
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 max-w-full">
          {REGIONS.map((region) => {
            const isActive = selected.toLowerCase() === region.value;
            return (
              <button
                key={region.value}
                id={`region-btn-${region.value}`}
                onClick={() => onChange(region.value)}
                className={`px-4 py-2 text-sm font-medium rounded-xl border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/10 hover:bg-blue-700"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 hover:border-slate-350 dark:hover:border-slate-600"
                }`}
              >
                {region.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default RegionFilter;
