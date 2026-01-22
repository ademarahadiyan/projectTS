import type { Metadata } from "next";
import AnalyzeMetrics from "@/components/ecommerce/EcommerceMetrics";
import React from "react";
import MonthlyTarget from "@/components/ecommerce/MonthlyTarget";
import MonthlySalesChart from "@/components/ecommerce/MonthlySalesChart";
import RecentOrders from "@/components/ecommerce/RecentOrders";
import DemographicCard from "@/components/ecommerce/DemographicCard";

export const metadata: Metadata = {
  title:
    "Next.js Analyze Dashboard | TailAdmin - Next.js Dashboard Template",
  description: "This is Next.js Home for TailAdmin Dashboard Template",
};

export default function AnalyzeDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
      {/* Baris 1: Scan Image & Audio Analyzer (kiri), Video Analyzer (kanan, tinggi penuh) */}
      <div className="flex flex-col gap-4 h-full">
        <div className="min-h-[180px]">
          <AnalyzeMetrics />
        </div>
        <div className="min-h-[180px]">
          <MonthlySalesChart />
        </div>
      </div>
      <div className="flex flex-col h-full justify-between min-h-[370px] md:min-h-[370px]">
        <MonthlyTarget />
      </div>

      {/* Baris 2: Geolocation (kiri), Critical Cases (kanan), sedang */}
      <div className="min-h-[260px] flex flex-col">
        <DemographicCard />
      </div>
      <div className="min-h-[260px] flex flex-col">
        <RecentOrders />
      </div>
    </div>
  );
}
