"use client";
import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/api";


export default function ScanAudioPage() {
  const [file, setFile] = useState<File | null>(null);
  const [audioResult, setAudioResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
    setAudioResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setAudioResult(null);
    try {
      const result = await api.uploadAudio<any>(file);
      setAudioResult(result);
    } catch (err: any) {
      setError(err?.error || "Failed to analyze audio.");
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
        <h1 className={`text-2xl font-bold mb-6 ${titleColor}`}>Scan Audio</h1>
        {/* INPUT */}
        <div className="flex w-full gap-3 mb-8">
          <input
            type="file"
            accept="audio/*"
            className={`w-full text-sm rounded p-3 border focus:outline-none ${inputStyle}`}
            onChange={handleFileChange}
            disabled={loading}
          />
          <button
            className="bg-blue-500 text-white px-6 py-3 rounded font-semibold hover:bg-blue-600 whitespace-nowrap"
            onClick={handleAnalyze}
            disabled={!file || loading}
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* RESULT GRID */}
        {audioResult && (
          <>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Result</h2>
                <p className={`text-xl font-semibold`}>
                  {audioResult.voiceAuthenticity || audioResult.status || "-"}
                </p>
              </div>
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Spectrogram Anomaly</h2>
                <p>{audioResult.spectrogramAnomaly || "-"}</p>
              </div>
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Frequency Deviation</h2>
                <p>{audioResult.frequencyDeviation || "-"}</p>
              </div>
              <div className={`${resultCard} rounded-lg p-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Speaker Consistency</h2>
                <p>{audioResult.speakerConsistency || "-"}</p>
              </div>
            </div>

            {/* METADATA */}
            {audioResult.metadata && (
              <div className={`${metadataCard} rounded-lg p-4 mb-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Metadata Audio</h2>
                <ul className="text-sm">
                  <li>Format: {audioResult.metadata.format}</li>
                  <li>Bitrate: {audioResult.metadata.bitrate}</li>
                  <li>Length: {audioResult.metadata.length}</li>
                </ul>
              </div>
            )}

            {/* DEEPFAKE VOCAL */}
            {audioResult.deepfakeVocal && (
              <div className={`${resultCard} rounded-lg p-4 mb-4 shadow-lg`}>
                <h2 className="font-bold text-lg mb-2">Deepfake Vocal Probability</h2>
                <p>{audioResult.deepfakeVocal}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
