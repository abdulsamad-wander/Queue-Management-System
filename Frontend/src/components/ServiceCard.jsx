"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
} from "recharts";

const data = [
  { name: "Counter 1", avgTime: 8, tokens: 45 },
  { name: "Counter 2", avgTime: 7, tokens: 52 },
  { name: "Counter 3", avgTime: 9, tokens: 38 },
  { name: "Counter 4", avgTime: 6, tokens: 58 },
  { name: "Counter 5", avgTime: 8, tokens: 47 },
  { name: "Counter 6", avgTime: 7, tokens: 49 },
];

function ServiceTimeChart() {
  return (
    <div className="border border-slate-100 shadow-sm rounded-lg bg-white">
      {/* Header */}
      <div className="p-4 pb-2 border-b border-slate-100">
        <h2 className="text-base font-semibold text-slate-900">
          Service Time by Counter
        </h2>
        <p className="text-xs text-slate-500">
          Average service time (minutes) and tokens served
        </p>
      </div>

      {/* Chart Content */}
      <div className="p-6">
        <div className="h-[300px] w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              barGap={0}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f1f5f9"
              />

              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                label={{
                  value: "Minutes",
                  angle: -90,
                  position: "insideLeft",
                  offset: 10,
                  fill: "#94a3b8",
                  fontSize: 11,
                }}
              />

              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />

              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{
                  paddingTop: "30px",
                  fontSize: "11px",
                  fontWeight: 500,
                }}
              />

              <Bar
                dataKey="avgTime"
                name="Avg Service Time (min)"
                fill="#2563eb"
                radius={[2, 2, 0, 0]}
                barSize={60}
              />

              <Bar
                dataKey="tokens"
                name="Tokens Served"
                fill="#10b981"
                radius={[2, 2, 0, 0]}
                barSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default ServiceTimeChart;
