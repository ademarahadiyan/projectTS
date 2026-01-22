"use client";
import React from "react";

type ScanLinkMetricsProps = {
  domain?: string;
};

export default function ScanLinkMetrics({ domain }: ScanLinkMetricsProps) {
  if (!domain) return null;
  const metrics = [
    { label: "Domain", value: domain },
    { label: "IP", value: "192.168.1.1" },
    { label: "Risk Score", value: "72" },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6 mb-6">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-2xl border border-gray-800 bg-gray-900 p-5 md:p-6">
          <div className="text-gray-400 text-xs mb-2">{m.label}</div>
          <div className={`font-bold text-white ${m.label === "Domain" ? "text-sm" : "text-xl"}`}>
            {m.value}
          </div>
        </div>
      ))}
    </div>
  );
}