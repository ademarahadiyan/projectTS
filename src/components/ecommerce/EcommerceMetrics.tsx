"use client";
import React from "react";
import Badge from "../ui/badge/Badge";
import { ArrowDownIcon, ArrowUpIcon, BoxIconLine } from "@/icons";

const EcommerceMetrics = () => {
  const percentage = 60; // nilai contoh

  // FIX: 60 juga masuk kategori merah
  const isAbove60 = percentage >= 60;

  return (
    <div className="w-full">
      <div className="w-full rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-white/[0.03] md:p-10">

        <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-xl dark:bg-gray-800">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="text-blue-500 dark:text-blue-400" viewBox="0 0 16 16">
            <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
            <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z" />
          </svg>
        </div>

        <div className="flex items-end justify-between mt-7">
          <div>
            <span className="text-base text-gray-500 dark:text-gray-400">
              Total critical scan images last month
            </span>
            <h1 className="mt-3 font-extrabold text-gray-800 text-5xl dark:text-white/90">
              120
            </h1>
          </div>

          {/* Badge otomatis */}
          <span
            className={`flex items-center gap-1 text-xs font-semibold rounded px-2 py-1
              ${isAbove60
                ? "text-red-600 bg-red-100 dark:bg-red-900/30"
                : "text-green-600 bg-green-100 dark:bg-green-900/30"
              }`}
          >
            {isAbove60 ? (
              <ArrowUpIcon className="w-3 h-3" />
            ) : (
              <ArrowDownIcon className="w-3 h-3" />
            )}
            {percentage.toFixed(2)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default EcommerceMetrics;
