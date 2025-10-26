
"use client"

import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegendContent } from "@/components/ui/chart";

const data = [
    { name: "Lumpy Skin", value: 400, color: "hsl(var(--chart-1))" },
    { name: "Foot Rot", value: 300, color: "hsl(var(--chart-2))" },
    { name: "Mastitis", value: 300, color: "hsl(var(--chart-3))" },
    { name: "Orf Virus", value: 200, color: "hsl(var(--chart-4))" },
]

const chartConfig = {
  "Lumpy Skin": {
    label: "Lumpy Skin",
  },
  "Foot Rot": {
    label: "Foot Rot",
  },
  "Mastitis": {
    label: "Mastitis",
  },
  "Orf Virus": {
    label: "Orf Virus",
  }
}

export function DiseaseChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Disease Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  strokeWidth={2}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend content={<ChartLegendContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}
