import React from "react";
import { FileDown, FileSpreadsheet } from "lucide-react";

function DashboardHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Real-time queue management and analytics
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* CSV Button */}
        <button
          className="flex items-center gap-2 h-9 px-3 py-2 border border-slate-300 text-slate-700 text-sm rounded-md bg-white hover:bg-slate-50 transition"
        >
          <FileSpreadsheet className="h-4 w-4" />
          Export CSV
        </button>

        {/* PDF Button */}
        <button
          className="flex items-center gap-2 h-9 px-3 py-2 text-white text-sm rounded-md bg-blue-600 hover:bg-blue-700 transition"
        >
          <FileDown className="h-4 w-4" />
          Export PDF
        </button>
      </div>
    </div>
  );
}

export default DashboardHeader;
