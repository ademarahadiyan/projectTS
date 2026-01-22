"use client";
import React from "react";

const reportRows = [
  { no: 1, category: "Authenticity Score", summary: "82%", status: "Medium Risk" },
  { no: 2, category: "Manipulation Check", summary: "2 anomalies", status: "Suspicious" },
  { no: 3, category: "Metadata Health", summary: "1 warning", status: "Needs Review" },
  { no: 4, category: "Content Type", summary: "Video", status: "Valid" },
  { no: 5, category: "Final Verdict", summary: "Likely Manipulated", status: "⚠️" },
];

export default function ReportPage() {
  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-gray-900 rounded-xl shadow">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">DeepTruth Executive Summary Report</h1>
          <div className="text-gray-400">Report ID: <span className="font-semibold text-white">#DTR-98321</span></div>
        </div>
        <button
          className="bg-purple-600 text-white px-4 py-2 rounded font-semibold hover:bg-purple-700"
          onClick={() => window.print()}
        >
          Export PDF
        </button>
      </div>
      {/* From/To Section */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <div className="text-gray-400 mb-1">From</div>
          <div className="font-bold text-white">DeepTruth SIC</div>
          <div className="text-gray-400">AI Content Verification System</div>
        </div>
        <div>
          <div className="text-gray-400 mb-1">To</div>
          <div className="font-bold text-white">User / Client</div>
          <div className="text-gray-400">Content: Video</div>
        </div>
      </div>
      {/* Main Table */}
      <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
        <table className="min-w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">No</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">Category</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">Summary</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {reportRows.map(row => (
              <tr key={row.no} className="border-t border-gray-800">
                <td className="px-4 py-3 text-white font-semibold">{row.no}</td>
                <td className="px-4 py-3 text-white">{row.category}</td>
                <td className="px-4 py-3 text-white">{row.summary}</td>
                <td className="px-4 py-3 text-white">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
