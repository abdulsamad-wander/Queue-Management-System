import React from "react";

function InfoCard({ title, items }) {
  return (
    <div className="border border-slate-100 rounded-lg shadow-sm bg-white">
      {/* Header */}
      <div className="py-4 px-6 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      </div>

      {/* Content */}
      <div className="pb-6 px-6">
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between group"
            >
              <div className="flex items-center gap-2">
                {item.dotColor && (
                  <div
                    className={`h-1.5 w-1.5 rounded-full ${item.dotColor}`}
                  />
                )}

                <span className="text-xs text-slate-500 group-hover:text-slate-900 transition-colors">
                  {item.label}
                </span>
              </div>

              <span className="text-xs font-semibold text-slate-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default InfoCard;
