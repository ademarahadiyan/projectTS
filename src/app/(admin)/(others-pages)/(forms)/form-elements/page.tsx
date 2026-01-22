
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FileInputExample from "@/components/form/form-elements/FileInputExample";
import { Metadata } from "next";
import React from "react";

function ScanImage() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 mt-6">
      <h3 className="text-lg font-semibold mb-2 text-white">Scan Image</h3>
      <input type="file" accept="image/*" className="block w-full text-sm text-gray-300" />
    </div>
  );
}

function ScanAudio() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 mt-6">
      <h3 className="text-lg font-semibold mb-2 text-white">Scan Audio</h3>
      <input type="file" accept="audio/*" className="block w-full text-sm text-gray-300" />
    </div>
  );
}

function ScanLink() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 mt-6">
      <h3 className="text-lg font-semibold mb-2 text-white">Scan Link</h3>
      <input type="url" placeholder="Paste a link here..." className="block w-full text-sm text-gray-300 bg-gray-900 rounded px-3 py-2" />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Next.js Form Elements | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Form Elements page for TailAdmin - Next.js Tailwind CSS Admin Dashboard Template",
};

export default function FormElements() {
  return (
    <div>
      <PageBreadcrumb pageTitle="From Elements" />
      <div className="max-w-2xl mx-auto">
        <FileInputExample />
        <ScanImage />
        <ScanAudio />
        <ScanLink />
      </div>
    </div>
  );
}
