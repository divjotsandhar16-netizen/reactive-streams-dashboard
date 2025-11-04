import React from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

/* Basic demo area chart to show flow of stream sizes across steps */
export default function ChartDisplay({ data }) {
  const fallback = [
    { step: "Start", value: 4 },
    { step: "map", value: 4 },
    { step: "filter", value: 2 },
    { step: "flatMap", value: 6 },
    { step: "reduce", value: 1 }
  ];

  const chartData = data || fallback;

  return (
    <div className="chart-card">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="glow" x1="0" x2="1">
              <stop offset="0%" stopColor="#7b61ff" stopOpacity={0.9}/>
              <stop offset="100%" stopColor="#5ee7df" stopOpacity={0.7}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
          <XAxis dataKey="step" tick={{ fill: "#c3eaf0" }} />
          <YAxis tick={{ fill: "#c3eaf0" }} />
          <Tooltip contentStyle={{ background: "#061425", borderRadius:8, border: "1px solid rgba(255,255,255,0.04)"}} itemStyle={{color:"#fff"}}/>
          <Area type="monotone" dataKey="value" stroke="url(#glow)" fill="url(#glow)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
