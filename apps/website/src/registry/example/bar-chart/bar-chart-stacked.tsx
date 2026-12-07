"use client"

import { ArrowUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"

const chartData = [
	{ day: "Sun", pro: 1.6, team: 1.5 },
	{ day: "Mon", pro: 2.12, team: 1.98 },
	{ day: "Tue", pro: 1.6, team: 1.5 },
	{ day: "Wed", pro: 2.2, team: 1.5 },
	{ day: "Thu", pro: 3, team: 1.8 },
	{ day: "Fri", pro: 3, team: 1.8 },
	{ day: "Sat", pro: 0.8, team: 1.2 },
]

const chartConfig = {
	pro: {
		label: "Pro plan",
		color: "var(--color-primary-border)",
	},
	team: {
		label: "Team plan",
		color: "var(--color-primary-focus)",
	},
} satisfies ChartConfig

function formatMillions(value: number) {
	return `$${Number(value.toFixed(2))}M`
}

function PlanTooltip({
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
			label: chartConfig.pro.label,
			color: "var(--color-pro)",
			value: formatMillions(point.pro),
		},
		{
			label: chartConfig.team.label,
			color: "var(--color-team)",
			value: formatMillions(point.team),
		},
	]

	return (
		<div className="border-soft bg-bg flex min-w-44 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.day} 2027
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
			<div className="border-soft mt-0.5 flex items-center justify-between gap-4 border-t pt-1.5">
				<span className="text-fg-secondary text-xs font-medium">Total</span>
				<span className="text-fg text-xs font-semibold tabular-nums">
					{formatMillions(point.pro + point.team)}
				</span>
			</div>
		</div>
	)
}

export default function BarChartStackedLegend() {
	return (
		<Card className="border-soft bg-fill1 flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-1.5 text-sm">
						<span className="text-fg-secondary font-medium">
							Weekly revenue by plan
						</span>
						<span className="text-fg-tertiary">2027</span>
					</div>
					<div className="flex items-baseline gap-2">
						<span className="heading-5 text-fg tabular-nums">25.6M</span>
						<span className="text-success-text inline-flex items-center gap-0.5 text-xs font-medium tabular-nums">
							<ArrowUp className="size-3.5" />
							+99.1%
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
					initialDimension={{ width: 500, height: 210 }}
					className="[&_.recharts-cartesian-axis-tick_text]:fill-fg-secondary aspect-auto h-full w-full">
					<BarChart
						accessibilityLayer
						data={chartData}
						margin={{
							top: 8,
							right: 8,
							left: 4,
							bottom: 0,
						}}>
						<CartesianGrid
							vertical={false}
							stroke="var(--color-soft)"
							strokeDasharray="4 4"
						/>
						<XAxis
							dataKey="day"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
						/>
						<YAxis
							domain={[0, 8]}
							ticks={[0, 2, 4, 6, 8]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => `$${value}M`}
						/>
						<ChartTooltip
							defaultIndex={1}
							cursor={false}
							content={<PlanTooltip />}
						/>
						<Bar
							dataKey="pro"
							stackId="a"
							fill="var(--color-pro)"
							stroke="var(--color-bg)"
							strokeWidth={1}
							radius={[0, 0, 4, 4]}
							barSize={28}
						/>
						<Bar
							dataKey="team"
							stackId="a"
							fill="var(--color-team)"
							stroke="var(--color-bg)"
							strokeWidth={1}
							radius={[4, 4, 0, 0]}
							barSize={28}
						/>
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
