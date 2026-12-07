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
	{ day: "Sun", desktop: 32000, mobile: 48000 },
	{ day: "Mon", desktop: 17204, mobile: 22951 },
	{ day: "Tue", desktop: 32000, mobile: 40000 },
	{ day: "Wed", desktop: 24000, mobile: 26345 },
	{ day: "Thu", desktop: 48000, mobile: 64000 },
	{ day: "Fri", desktop: 32000, mobile: 48000 },
	{ day: "Sat", desktop: 24000, mobile: 32000 },
]

const chartConfig = {
	desktop: {
		label: "Desktop",
		color: "var(--color-primary-border)",
	},
	mobile: {
		label: "Mobile",
		color: "var(--color-primary-focus)",
	},
} satisfies ChartConfig

function SessionsTooltip({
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
			label: chartConfig.desktop.label,
			color: "var(--color-desktop)",
			value: point.desktop.toLocaleString(),
		},
		{
			label: chartConfig.mobile.label,
			color: "var(--color-mobile)",
			value: point.mobile.toLocaleString(),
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
		</div>
	)
}

export default function BarChartMultiple() {
	return (
		<Card className="border-soft bg-fill1 flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-1.5 text-sm">
						<span className="text-fg-secondary font-medium">
							Website sessions by device
						</span>
						<span className="text-fg-tertiary">2027</span>
					</div>
					<div className="flex items-baseline gap-2">
						<span className="heading-5 text-fg tabular-nums">490.5k</span>
						<span className="text-success-text inline-flex items-center gap-0.5 text-xs font-medium tabular-nums">
							<ArrowUp className="size-3.5" />
							+11.1%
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
						barGap={2}
						margin={{
							top: 8,
							right: 8,
							left: 4,
							bottom: 0,
						}}>
						<CartesianGrid vertical={false} stroke="var(--color-soft)" />
						<XAxis
							dataKey="day"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
						/>
						<YAxis
							domain={[0, 80000]}
							ticks={[0, 20000, 40000, 60000, 80000]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => `${value / 1000}k`}
						/>
						<ChartTooltip
							defaultIndex={1}
							cursor={false}
							content={<SessionsTooltip />}
						/>
						<Bar
							dataKey="desktop"
							fill="var(--color-desktop)"
							radius={[4, 4, 0, 0]}
							barSize={16}
						/>
						<Bar
							dataKey="mobile"
							fill="var(--color-mobile)"
							radius={[4, 4, 0, 0]}
							barSize={16}
						/>
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
