/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface BorderCountryProps {
  key?: React.Key | string;
  code: string;
  name?: string;
}

export function BorderCountry({ code, name }: BorderCountryProps) {
  const displayLabel = name || code;

  return (
    <a
      href={`#/country/${code.toLowerCase()}`}
      id={`border-${code.toLowerCase()}`}
      className="inline-flex items-center justify-center px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg shadow-sm hover:shadow hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-150 cursor-pointer text-center"
    >
      <span className="truncate max-w-[120px]">{displayLabel}</span>
    </a>
  );
}

export default BorderCountry;
