"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sankey, Tooltip, ResponsiveContainer, Layer, Rectangle } from "recharts"
import { sankeyData } from "./data"

const colors = ["#3b82f6", "#f43f5e", "#f43f5e", "#f43f5e", "#f43f5e", "#f43f5e", "#f43f5e", "#f43f5e", "#f43f5e", "#10b981"];

const SankeyNode = ({ x, y, width, height, index, payload, containerWidth }: any) => {
  const isOut = x + width + 6 > containerWidth;
  return (
    <Layer key={`CustomNode${index}`}>
      <Rectangle
        x={x}
        y={y}
        width={width}
        height={height}
        fill={colors[index % colors.length]}
        fillOpacity="1"
        radius={4}
      />
      <text
        textAnchor={isOut ? "end" : "start"}
        x={isOut ? x - 6 : x + width + 6}
        y={y + height / 2}
        fontSize="12"
        fill="#334155"
        fontWeight={500}
        dominantBaseline="middle"
      >
        {payload.name}
      </text>
      <text
        textAnchor={isOut ? "end" : "start"}
        x={isOut ? x - 6 : x + width + 6}
        y={y + height / 2 + 14}
        fontSize="10"
        fill="#64748b"
        dominantBaseline="middle"
      >
        ${payload.value.toLocaleString()}
      </text>
    </Layer>
  );
};

export function RevenueCostSankey() {
    return (
        <Card className="shadow-sm col-span-full">
            <CardHeader>
                <CardTitle>Revenue Flow (Sankey Diagram)</CardTitle>
                <CardDescription>Visualizing how Gross Revenue distributes into expenses and Net Profit</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <Sankey
                            data={sankeyData}
                            nodePadding={40}
                            margin={{ left: 120, right: 120, top: 20, bottom: 20 }}
                            link={{ stroke: '#cbd5e1', strokeOpacity: 0.4 }}
                            node={<SankeyNode />}
                        >
                            <Tooltip
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(value: any) => `$${value.toLocaleString()}`}
                            />
                        </Sankey>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
