"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardFooter, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"

const chartData = [
	{ month: "January", desktop: 186, mobile: 80 },
	{ month: "February", desktop: 305, mobile: 200 },
	{ month: "March", desktop: 237, mobile: 120 },
	{ month: "April", desktop: 73, mobile: 190 },
	{ month: "May", desktop: 209, mobile: 130 },
	{ month: "June", desktop: 214, mobile: 140 },
]

const chartConfig = {
	desktop: {
		label: "Desktop",
		color: "var(--color-primary)",
	},
	mobile: {
		label: "Mobile",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function VisitorsTooltip({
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
		<div className="border-soft bg-bg flex min-w-44 flex-col rounded-xl border shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<div className="flex flex-col gap-1.5 px-3 py-2.5">
				<span className="text-fg-secondary text-xs font-medium">
					{point.month} 2027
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
			<div className="border-soft flex items-center justify-between gap-4 border-t px-3 py-2">
				<span className="text-fg-secondary text-xs font-medium">Total</span>
				<span className="text-fg text-xs font-semibold tabular-nums">
					{(point.desktop + point.mobile).toLocaleString()}
				</span>
			</div>
		</div>
	)
}

export default function ChartBarPreview() {
	return (
		<Card className="border-soft flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<span className="text-fg-secondary text-sm font-medium">
						Website sessions by device
					</span>
					<span className="heading-5 tabular-nums">2,084</span>
				</div>
			</CardHeader>

			<CardContent className="min-h-0 w-full flex-1 p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 500, height: 210 }}
					className="aspect-auto h-full w-full">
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
							dataKey="month"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							tickFormatter={(value) => value.slice(0, 3)}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<YAxis
							domain={[0, 350]}
							ticks={[0, 100, 200, 300]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<ChartTooltip cursor={false} content={<VisitorsTooltip />} />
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

			<CardFooter className="flex w-full items-center justify-center gap-5 p-0">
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
			</CardFooter>
		</Card>
	)
}
