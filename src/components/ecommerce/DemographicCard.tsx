"use client";
import Image from "next/image";

import CountryMap from "./CountryMap";


export default function DemographicCard() {


  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Geolocation From URL
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            
          </p>
        </div>


      </div>
      <div className="px-4 py-6 my-6 overflow-hidden border border-gary-200 rounded-2xl bg-gray-50 dark:border-gray-800 dark:bg-gray-900 sm:px-6">
        <div
          id="mapOne"
          className="mapOne map-btn -mx-4 -my-6 h-[212px] w-[252px] 2xsm:w-[307px] xsm:w-[358px] sm:-mx-6 md:w-[668px] lg:w-[634px] xl:w-[393px] 2xl:w-[554px]"
        >
          <CountryMap />
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-col items-start justify-between">
            <h4 className="font-semibold text-gray-800 text-theme-sm dark:text-white/90 mb-2">Top Critical URL</h4>
          <div className="space-y-2 w-full">
            <div className="rounded-lg bg-blue-50 dark:bg-blue-900/20 px-4 py-2 w-full">
              <span className="text-blue-700 dark:text-blue-300 font-bold">1. http://coinbase-pros-en.framer.ai</span>
            </div>
            <div className="rounded-lg bg-blue-50 dark:bg-blue-900/20 px-4 py-2 w-full">
              <span className="text-blue-700 dark:text-blue-300 font-bold">2. http://cu4a8ez5.at-the-lake.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}