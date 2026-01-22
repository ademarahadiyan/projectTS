
"use client";
import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function ScanVideoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [videoResult, setVideoResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
    setVideoResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setVideoResult(null);
    try {
      const result = await api.uploadVideo<any>(file);
      setVideoResult(result);
    } catch (err: any) {
      setError(err?.error || "Gagal menganalisis video.");
    } finally {
      setLoading(false);
    }
  };

  // ====== LIGHT MODE STYLE ======
  const cardBg = theme === "light" ? "bg-blue-100" : "bg-[#0B1221]";
  const titleColor = theme === "light" ? "text-blue-900" : "text-blue-300";

  const inputStyle =
    theme === "light"
      ? "bg-blue-200 text-blue-900 border-blue-400 placeholder-blue-700"
      : "bg-[#0B1221] text-blue-100 border-[#1E293B]";

  // ====== RESULT CARD STYLE ======
  const resultCard =
    theme === "light"
      ? "bg-blue-200 text-blue-900"
      : "bg-blue-800 text-blue-50";

  const metadataCard =
    theme === "light"
      ? "bg-blue-300 text-blue-900"
      : "bg-blue-900 text-blue-100";

  return (
    <div className="w-full flex justify-center mt-16 px-8">
      {/* CARD UTAMA */}
      <div className={`w-full max-w-[1400px] ${cardBg} p-8 rounded-lg shadow`}>
        <h1 className={`text-2xl font-bold mb-6 ${titleColor}`}>Scan Video</h1>
        {/* FILE INPUT */}
        <div className="flex w-full gap-3 mb-8">
          <input
            type="file"
            accept="video/*"
            className={`w-full text-sm rounded p-3 border focus:outline-none ${inputStyle}`}
            onChange={handleFileChange}
            disabled={loading}
          />
          <button
            className="bg-blue-500 text-white px-6 py-3 rounded font-semibold hover:bg-blue-600 whitespace-nowrap"
            onClick={handleAnalyze}
            disabled={!file || loading}
          >
            {loading ? "Menganalisis..." : "Analyze"}
          </button>
        </div>
        {/* ERROR */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
        )}
        {/* RESULT GRID */}
        {videoResult && (
          <>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Authenticity Score</h2>
                <p className="text-xl font-semibold">{videoResult.authenticityScore || videoResult.status || "-"}</p>
              </div>
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Heatmap</h2>
                <p>{videoResult.heatmap || "-"}</p>
              </div>
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Deepfake Classifier</h2>
                <p>{videoResult.deepfakeClassifier || "-"}</p>
                <h2 className="font-bold text-lg mt-4 mb-2">Lip-sync Score</h2>
                <p>{videoResult.lipSyncScore || "-"}</p>
              </div>
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Metadata</h2>
                <ul className="text-sm">
                  <li>Codec: {videoResult.metadata?.codec || "-"}</li>
                  <li>Bitrate: {videoResult.metadata?.bitrate || "-"}</li>
                  <li>Encoder: {videoResult.metadata?.encoder || "-"}</li>
                </ul>
              </div>
            </div>
            {/* OSINT */}
            {videoResult.osint && (
              <div className={`${metadataCard} rounded-lg p-4 mb-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">OSINT Information</h2>
                <ul className="text-sm">
                  <li>DNS: {videoResult.osint.dns || "-"}</li>
                  <li>WHOIS: {videoResult.osint.whois || "-"}</li>
                  <li>GeoIP: {videoResult.osint.geoip || "-"}</li>
                  <li>SSL: {videoResult.osint.ssl || "-"}</li>
                </ul>
              </div>
            )}
            {/* TIMELINE ANOMALY */}
            {videoResult.timelineAnomaly && (
              <div className={`${resultCard} rounded-lg p-4 mb-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Timeline Anomaly</h2>
                <p>{videoResult.timelineAnomaly}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>

    // add comment adema nama saya
  );
}
