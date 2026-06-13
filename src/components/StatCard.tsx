/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div 
      className="bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-750 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/40 transition-colors duration-200 flex items-start gap-4"
      id={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="p-3 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700/50 shrink-0">
        {icon}
      </div>
      <div className="overflow-hidden min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
          {label}
        </p>
        <p className="text-base font-bold text-slate-800 dark:text-slate-100 break-words leading-snug">
          {value}
        </p>
      </div>
    </div>
  );
}

export default StatCard;
