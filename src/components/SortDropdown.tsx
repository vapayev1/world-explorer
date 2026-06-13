/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SlidersHorizontal } from "lucide-react";

interface SortDropdownProps {
  value: string;
  onChange: (sortKey: string) => void;
}

const SORT_OPTIONS = [
  { value: "name-asc", label: "Nom: A-Z" },
  { value: "name-desc", label: "Nom: Z-A" },
  { value: "pop-desc", label: "Aholi: Ko'pdan ozga" },
  { value: "pop-asc", label: "Aholi: Ozdan ko'pga" },
  { value: "area-desc", label: "Maydon: Kattadan kichikka" },
  { value: "area-asc", label: "Maydon: Kichikdan kattaga" }
];

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative flex items-center gap-2" id="sort-dropdown-container">
      <div className="text-slate-400 dark:text-slate-500">
        <SlidersHorizontal size={18} />
      </div>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm cursor-pointer transition-all"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value} className="bg-white dark:bg-slate-800">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortDropdown;
