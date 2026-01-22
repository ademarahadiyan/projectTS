"use client";
import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/api";

export default function ScanLinkPage() {
  const [url, setUrl] = useState("");
  const [linkResult, setLinkResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();

  const handleAnalyze = async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    setLinkResult(null);
    try {
      const result = await api.analyzeOsint<any>(url);
      setLinkResult(result);
    } catch (err: any) {
      setError(err?.error || "Gagal menganalisis link.");
    } finally {
      setLoading(false);
    }
  };

  // === COPY PERSIS STYLE AUDIO ===
  const inputStyle =
    theme === "light"
      ? "bg-blue-200 text-blue-900 border-blue-400 placeholder-blue-700"
      : "bg-[#0B1221] text-blue-100 border-[#1E293B]";

  return (
    <div className="w-full flex justify-center mt-16 px-8">
      <div
        className={`w-full max-w-[1400px] ${
          theme === "light" ? "bg-blue-100" : "bg-[#0B1221]"
        } p-8 rounded-lg shadow`}
      >
        <h1
          className={`text-2xl font-bold mb-6 ${
            theme === "light" ? "text-blue-900" : "text-blue-300"
          }`}
        >
          Scan Link
        </h1>

        {/* INPUT PERSIS AUDIO */}
        <div className="flex w-full gap-3 mb-8">
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setLinkResult(null);
              setError(null);
            }}
            placeholder="https://example.com"
            className={`w-full text-sm rounded p-3 border focus:outline-none ${inputStyle}`}
            disabled={loading}
          />
          <button
            className="bg-blue-500 text-white px-6 py-3 rounded font-semibold hover:bg-blue-600 whitespace-nowrap"
            onClick={handleAnalyze}
            disabled={!url || loading}
          >
            {loading ? "Menganalisis..." : "Analyze"}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
        )}

        {/* HASIL */}
        {linkResult && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-blue-200 text-blue-900 rounded-lg p-4 shadow-lg">
                <h2 className="font-bold text-lg mb-2">DNS</h2>
                <p>{linkResult.dns || "-"}</p>
              </div>
              <div className="bg-blue-200 text-blue-900 rounded-lg p-4 shadow-lg">
                <h2 className="font-bold text-lg mb-2">Whois</h2>
                <p>{linkResult.whois || "-"}</p>
              </div>
              <div className="bg-blue-200 text-blue-900 rounded-lg p-4 shadow-lg">
                <h2 className="font-bold text-lg mb-2">GeoIP</h2>
                <p>{linkResult.geoip || "-"}</p>
              </div>
              <div className="bg-blue-200 text-blue-900 rounded-lg p-4 shadow-lg">
                <h2 className="font-bold text-lg mb-2">SSL</h2>
                <p>{linkResult.ssl || "-"}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
