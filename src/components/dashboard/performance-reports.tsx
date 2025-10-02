'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

const generationDemandData = [
  { month: 'Jan', generation: 420, demand: 390 },
  { month: 'Feb', generation: 480, demand: 410 },
  { month: 'Mar', generation: 550, demand: 450 },
  { month: 'Apr', generation: 620, demand: 580 },
  { month: 'May', generation: 710, demand: 650 },
  { month: 'Jun', generation: 800, demand: 720 },
];

const generationDemandChartConfig = {
  generation: {
    label: 'Generation (GWh)',
    color: 'hsl(var(--chart-1))',
  },
  demand: {
    label: 'Demand (GWh)',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

const sourceBreakdownData = [
  { source: 'Solar', value: 45, fill: 'hsl(var(--chart-1))' },
  { source: 'Wind', value: 35, fill: 'hsl(var(--chart-2))' },
  { source: 'Hydro', value: 15, fill: 'hsl(var(--chart-3))' },
  { source: 'Other', value: 5, fill: 'hsl(var(--chart-4))' },
];

const sourceBreakdownChartConfig = {
  value: {
    label: 'Percentage',
  },
  Solar: {
    label: 'Solar',
    color: 'hsl(var(--chart-1))',
  },
  Wind: {
    label: 'Wind',
    color: 'hsl(var(--chart-2))',
  },
  Hydro: {
    label: 'Hydro',
    color: 'hsl(var(--chart-3))',
  },
  Other: {
    label: 'Other',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export function PerformanceReports() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Performance Reports</CardTitle>
        <CardDescription>
          Analysis of energy generation, demand, and sources.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col">
          <h3 className="mb-2 text-sm font-semibold">Generation vs. Demand</h3>
          <ChartContainer config={generationDemandChartConfig} className="h-[200px] w-full">
            <LineChart
              data={generationDemandData}
              margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Line
                dataKey="generation"
                type="monotone"
                stroke="var(--color-generation)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey="demand"
                type="monotone"
                stroke="var(--color-demand)"
                strokeWidth={2}
                dot={false}
              />
              <ChartLegend content={<ChartLegendContent />} />
            </LineChart>
          </ChartContainer>
        </div>
        <div className="flex flex-col">
          <h3 className="mb-2 text-sm font-semibold">Energy Source Breakdown (%)</h3>
          <ChartContainer config={sourceBreakdownChartConfig} className="h-[200px] w-full">
            <BarChart data={sourceBreakdownData} layout="vertical" margin={{ left: -10, right: 30 }}>
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="source"
                type="category"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={60}
              />
              <XAxis type="number" dataKey="value" hide />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Bar dataKey="value" radius={5} />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
