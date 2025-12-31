import React from "react";

function StatCard({ title, value, subtitle, icon: Icon, trend, trendType, iconColor }) {
  return (
    <div className="overflow-hidden border border-slate-100 rounded-lg shadow-sm bg-white">
      <div className="p-6">
        <div className="flex items-start justify-between">
          {/* Left content */}
          <div className="flex flex-col gap-4">
            <div className={`p-2 w-fit rounded-lg ${iconColor || "bg-blue-50 text-blue-600"}`}>
              <Icon className="h-5 w-5" />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-500">{title}</p>
              <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
              <p className="text-xs text-slate-400 font-medium">{subtitle}</p>
            </div>
          </div>

          {/* Trend badge */}
          {trend && (
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                trendType === "up"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
