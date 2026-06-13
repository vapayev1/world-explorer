/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export function Loading() {
  const skeletons = Array.from({ length: 12 });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse" id="loading-grid">
      {skeletons.map((_, index) => (
        <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700/50 flex flex-col h-[380px]">
          {/* Flag skeleton */}
          <div className="w-full h-44 bg-slate-200 dark:bg-slate-700" />
          
          {/* Content skeleton */}
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-md w-3/4 mb-4" />
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="h-4 bg-slate-250 dark:bg-slate-750/50 rounded-md w-1/4" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-1/2" />
                </div>
                <div className="flex justify-between items-center">
                  <div className="h-4 bg-slate-250 dark:bg-slate-750/50 rounded-md w-1/4" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-1/3" />
                </div>
                <div className="flex justify-between items-center">
                  <div className="h-4 bg-slate-250 dark:bg-slate-750/50 rounded-md w-1/4" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-2/5" />
                </div>
              </div>
            </div>
            
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl w-full mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loading;
