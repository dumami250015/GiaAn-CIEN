"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { WTP_CHART_DATA } from "@/data/cien-project-data";

export function WtpComparisonChart() {
  return (
    <div className="h-72 sm:h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={WTP_CHART_DATA}
          margin={{ top: 18, right: 12, left: -12, bottom: 6 }}
          barGap={8}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="#E6DFD5" vertical={false} />
          <XAxis
            dataKey="bracket"
            tick={{ fill: "#435060", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "#E6DFD5" }}
            tickLine={false}
          />
          <YAxis
            unit="%"
            domain={[0, 60]}
            tick={{ fill: "#687588", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "#F2ECE4", opacity: 0.6 }}
            formatter={(value: number) => [
              `${value.toFixed(1).replace(".", ",")}%`,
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
            dataKey="onlineQrPercent"
            name="Gói QR + Rà soát báo cáo"
            fill="#0F6E66"
            radius={[8, 8, 0, 0]}
            maxBarSize={42}
          />
          <Bar
            dataKey="homeVisitPercent"
            name="Dịch vụ thăm nhà 60 phút"
            fill="#C85A32"
            radius={[8, 8, 0, 0]}
            maxBarSize={42}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
