"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { THREE_YEAR_PROJECTIONS } from "@/data/cien-project-data";

export function ThreeYearFinanceChart() {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={THREE_YEAR_PROJECTIONS}
          margin={{ top: 18, right: 16, left: -6, bottom: 8 }}
          barGap={12}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="#E6DFD5" vertical={false} />
          <XAxis
            dataKey="ordersLabel"
            tick={{ fill: "#18222F", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "#E6DFD5" }}
            tickLine={false}
          />
          <YAxis
            unit=" tr"
            domain={[-30, 140]}
            tick={{ fill: "#687588", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <ReferenceLine y={0} stroke="#687588" strokeWidth={1.25} />
          <Tooltip
            cursor={{ fill: "#F2ECE4", opacity: 0.6 }}
            formatter={(value: number, name: string) => [
              `${value > 0 && name.includes("Thặng dư") ? "+" : ""}${value
                .toFixed(2)
                .replace(".", ",")} triệu VNĐ`,
              name,
            ]}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              border: "1px solid #E6DFD5",
              fontSize: "13px",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
            iconType="circle"
          />
          <Bar
            dataKey="annualRevenueMillion"
            name="Doanh thu năm"
            fill="#0F6E66"
            radius={[8, 8, 0, 0]}
            maxBarSize={54}
          />
          <Bar
            dataKey="netOperatingMillion"
            name="Thặng dư vận hành / Đầu tư năm đầu"
            fill="#18795B"
            radius={[8, 8, 8, 8]}
            maxBarSize={54}
          >
            {THREE_YEAR_PROJECTIONS.map((entry) => (
              <Cell
                key={entry.yearLabel}
                fill={entry.netOperatingMillion < 0 ? "#C53030" : "#18795B"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
