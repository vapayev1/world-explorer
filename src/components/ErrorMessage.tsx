/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div 
      id="error-container"
      className="flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl shadow-sm my-12"
    >
      <div className="p-3 bg-rose-150 dark:bg-rose-900/40 text-rose-600 dark:text-rose-450 rounded-full mb-4">
        <AlertTriangle size={36} className="animate-bounce" />
      </div>
      
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">
        Xatolik yuz berdi
      </h3>
      
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
        {message || "Ma'lumotlarni yuklab bo'lmadi. Internet aloqangizni tekshirib ko'ring."}
      </p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          id="retry-button"
          className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-md hover:shadow-lg hover:shadow-rose-550/20 transition-all font-medium text-sm duration-200"
        >
          <RefreshCcw size={16} />
          Qaytadan urinish
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
