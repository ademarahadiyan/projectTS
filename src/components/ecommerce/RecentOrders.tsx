"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import { useTheme } from "@/context/ThemeContext";

interface CaseData {
  id: number;
  category: "Video" | "Audio" | "Image" | "Link";
  total: number;
  status: "Critical" | "Warning" | "Safe";
  description: string;
  source: string;
}

const caseData: CaseData[] = [
  { id: 1, category: "Video", total: 120, status: "Critical", description: "Video hoax detected", source: "Video Of Gemini" },
  { id: 2, category: "Audio", total: 85, status: "Safe", description: "Audio verified", source: "Audio Of Voicenote" },
  { id: 3, category: "Image", total: 120, status: "Critical", description: "Image hoax detected", source: "Image Of Gemini" },
  { id: 4, category: "Link", total: 60, status: "Critical", description: "Link hoax detected", source: "URL Of GitHub" },
];

const timeIntervals = ["24 hours", "this past week", "this past month"];

import React, { useState } from "react";

export default function RecentOrders() {
  const { theme } = useTheme();
  const [selectedInterval, setSelectedInterval] = useState(timeIntervals[0]);

  const isLight = theme === "light";

  return (
    <div
      className={`h-full flex flex-col overflow-hidden rounded-2xl border px-5 pb-2 pt-6 sm:px-6
        ${isLight ? "bg-white border-gray-300" : "bg-[#0B172F] border-gray-800"}
      `}
    >
      {/* Header */}
      <div className="flex flex-col gap-3 mb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3
            className={`text-xl font-semibold ${
              isLight ? "text-gray-900" : "text-white/95"
            }`}
          >
            Critical Cases from All Features
          </h3>
        </div>

        <div className="flex items-center">
          <select
            value={selectedInterval}
            onChange={(e) => setSelectedInterval(e.target.value)}
            className={`
              rounded-lg px-4 py-2.5 text-base font-medium shadow-theme-xs 
              border 
              ${isLight 
                ? "bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200" 
                : "bg-[#0F223F] border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
              }
            `}
          >
            {timeIntervals.map((interval) => (
              <option key={interval} value={interval} className="text-black">
                {interval}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 max-w-full overflow-x-auto">
        <Table>
          <TableHeader
            className={`border-y ${
              isLight ? "border-gray-300 bg-gray-100" : "border-gray-700"
            }`}
          >
            <TableRow>
              {["Category", "Total Case", "Status", "Description", "Source"].map(
                (header) => (
                  <TableCell
                    key={header}
                    isHeader
                    className={`py-4 font-medium text-base text-start ${
                      isLight ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    {header}
                  </TableCell>
                )
              )}
            </TableRow>
          </TableHeader>

          <TableBody className={`${isLight ? "divide-gray-200" : "divide-gray-800"} divide-y`}>
            {caseData.map((item) => (
              <TableRow key={item.id}>
                <TableCell
                  className={`py-4 font-semibold text-base ${
                    isLight ? "text-gray-900" : "text-white"
                  }`}
                >
                  {item.category}
                </TableCell>

                <TableCell
                  className={`py-4 text-base ${
                    isLight ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  {item.total}
                </TableCell>

                <TableCell className="py-4 text-base">
                  <Badge
                    size="sm"
                    color={
                      item.status === "Critical"
                        ? "error"
                        : item.status === "Warning"
                        ? "warning"
                        : "success"
                    }
                  >
                    {item.status}
                  </Badge>
                </TableCell>

                <TableCell
                  className={`py-4 text-base ${
                    isLight ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  {item.description}
                </TableCell>

                <TableCell
                  className={`py-4 text-base ${
                    isLight ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  {item.source}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
