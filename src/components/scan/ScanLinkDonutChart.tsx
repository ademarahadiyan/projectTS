"use client";
import React from "react";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function ScanLinkDonutChart() {
  const options = {
    labels: ["Critical", "Non-Critical"],
    colors: ["#a21caf", "#22d3ee"], // cyan and purple for consistency
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ["#fff"]
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
        },
      },
    },
  };
  const series = [70, 30]; // 70% non-critical, 30% critical
  return (
    <div className="bg-gray-900 rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Risk Level</h3>
      <ReactApexChart options={options} series={series} type="donut" height={250} />
      <div className="flex flex-col gap-2 mt-6">
        <div className="flex items-center gap-3">
          <span className="inline-block w-6 h-6 rounded-full bg-cyan-400 mr-2"></span>
          <div>
            <div className="font-semibold text-white">Non-Critical</div>
            <div className="text-xs text-gray-400">30%</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-block w-6 h-6 rounded-full bg-purple-800 mr-2"></span>
          <div>
            <div className="font-semibold text-white">Critical</div>
            <div className="text-xs text-gray-400">70%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
