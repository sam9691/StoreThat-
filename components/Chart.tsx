"use client";

import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { calculatePercentage, convertFileSize } from "@/lib/utils";

const chartConfig = {
  size: { label: "Size" },
  used: { label: "Used", color: "#00ffff" },
} satisfies ChartConfig;

export const Chart = ({ used = 0 }: { used: number }) => {
  const chartData = [{ storage: "used", fill: "#00ffff", used: used }];

  return (
    <Card className="chart">
      <CardContent className="flex-1 p-0">
        <ChartContainer config={chartConfig} className="chart-container">
          <RadialBarChart
            data={chartData}
            startAngle={90}
            endAngle={Number(calculatePercentage(used)) + 90}
            innerRadius={80}
            outerRadius={110}
          >
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="polar-grid"
              polarRadius={[86, 74]}
            />
            <RadialBar dataKey="used" background cornerRadius={10} />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan x={viewBox.cx} y={viewBox.cy} className="chart-total-percentage">
                          {used && calculatePercentage(used)
                            ? calculatePercentage(used).toString().replace(/^0+/, "")
                            : "0"}%
                        </tspan>
                        <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 24} className="fill-cyan-700 text-xs">
                          USED
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardHeader className="chart-details">
        <CardTitle className="chart-title">
          <span className="text-cyan-700 mr-2 text-sm">◈</span>
          STORAGE MATRIX
        </CardTitle>
        <CardDescription className="chart-description">
          {used ? convertFileSize(used) : "0 B"} / 2GB ALLOCATED
        </CardDescription>
        <div className="mt-3 space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-cyan-700 tracking-wider">CAPACITY</span>
            <span className="text-cyan-400">2.00 GB</span>
          </div>
          <div className="h-1 bg-cyan-500/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full shadow-[0_0_8px_rgba(0,255,255,0.6)]"
              style={{ width: `${Math.min(Number(calculatePercentage(used)), 100)}%` }}
            />
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};
