"use client"

import { ArrowUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"

const chartData = [
	{ month: "Jan", organic: 43.8, paid: 56.2 },
	{ month: "Feb", organic: 47.2, paid: 52.8 },
	{ month: "Mar", organic: 49.1, paid: 50.9 },
	{ month: "Apr", organic: 50, paid: 50 },
	{ month: "May", organic: 46.6, paid: 53.4 },
	{ month: "Jun", organic: 38.5, paid: 61.5 },
	{ month: "Jul", organic: 30.2, paid: 69.8 },
	{ month: "Aug", organic: 25.9, paid: 74.1 },
	{ month: "Sep", organic: 25, paid: 75 },
	{ month: "Oct", organic: 27.4, paid: 72.6 },
	{ month: "Nov", organic: 33.6, paid: 66.4 },
	{ month: "Dec", organic: 46.2, paid: 53.8 },
]

const chartConfig = {
	organic: {
		label: "Organic search",
		color: "var(--color-primary)",
	},
	paid: {
		label: "Paid campaigns",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function TrafficShareTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: (typeof chartData)[number]
	}>
}) {
	if (!active || !payload?.length) {
		return null
	}

	const point = payload[0]?.payload
	if (!point) {
		return null
	}

	const rows = [
		{
			label: "Organic search",
			color: "var(--color-organic)",
			value: `${point.organic.toFixed(1)}%`,
		},
		{
			label: "Paid campaigns",
			color: "var(--color-paid)",
			value: `${point.paid.toFixed(1)}%`,
		},
	]

	return (
		<div className="border-soft bg-bg flex min-w-44 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.month} 2026
			</span>
			<div className="flex flex-col gap-1">
				{rows.map((row) => (
					<div
						key={row.label}
						className="flex items-center justify-between gap-4">
						<div className="flex items-center gap-2">
							<span
								className="size-2.5 shrink-0 rounded-[3px]"
								style={{ backgroundColor: row.color }}
							/>
							<span className="text-fg-secondary text-xs font-medium">
								{row.label}
							</span>
						</div>
						<span className="text-fg text-xs font-medium tabular-nums">
							{row.value}
						</span>
					</div>
				))}
			</div>
		</div>
	)
}

export default function AreaChartExpand() {
	return (
		<Card className="border-soft bg-fill1 flex h-90 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<span className="text-fg-secondary text-sm font-medium">
						Website traffic share by source
					</span>
					<div className="flex items-baseline gap-2">
						<span className="heading-5 text-fg tabular-nums">362.8k</span>
						<span className="text-success-text inline-flex items-center gap-0.5 text-xs font-medium tabular-nums">
							<ArrowUp className="size-3.5" />
							+2.8%
						</span>
						<span className="text-fg-tertiary text-xs">vs. 2026</span>
					</div>
				</div>

				<div className="flex items-center gap-3.5">
					{Object.entries(chartConfig).map(([key, item]) => (
						<div key={key} className="flex items-center gap-1.5">
							<span
								className="size-2.5 shrink-0 rounded-[3px]"
								style={{ backgroundColor: item.color }}
							/>
							<span className="text-fg-secondary text-xs font-medium">
								{item.label}
							</span>
						</div>
					))}
				</div>
			</CardHeader>

			<CardContent className="min-h-0 w-full flex-1 p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 500, height: 250 }}
					className="[&_.recharts-cartesian-axis-tick_text]:fill-fg-secondary aspect-auto h-full w-full">
					<AreaChart
						accessibilityLayer
						data={chartData}
						stackOffset="expand"
						margin={{
							top: 8,
							right: 14,
							left: 4,
							bottom: 0,
						}}>
						<defs>
							<linearGradient id="fillOrganic" x1="0" y1="0" x2="0" y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-organic)"
									stopOpacity={0.14}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-organic)"
									stopOpacity={0.04}
								/>
							</linearGradient>
							<linearGradient id="fillPaid" x1="0" y1="0" x2="0" y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-paid)"
									stopOpacity={0.28}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-paid)"
									stopOpacity={0.1}
								/>
							</linearGradient>
						</defs>
						<CartesianGrid
							vertical={false}
							stroke="var(--color-soft)"
							strokeDasharray="4 4"
						/>
						<XAxis
							dataKey="month"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							interval={0}
						/>
						<YAxis
							domain={[0, 1]}
							ticks={[0, 0.25, 0.5, 0.75, 1]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => `${Math.round(value * 100)}%`}
						/>
						<ChartTooltip
							defaultIndex={3}
							cursor={{
								stroke: "var(--color-fg-tertiary)",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							content={<TrafficShareTooltip />}
						/>
						<Area
							dataKey="paid"
							type="natural"
							fill="url(#fillPaid)"
							stroke="var(--color-paid)"
							strokeWidth={1.5}
							stackId="a"
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-paid)",
								strokeWidth: 2,
							}}
						/>
						<Area
							dataKey="organic"
							type="natural"
							fill="url(#fillOrganic)"
							stroke="var(--color-organic)"
							strokeWidth={1.5}
							stackId="a"
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-organic)",
								strokeWidth: 2,
							}}
						/>
					</AreaChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
