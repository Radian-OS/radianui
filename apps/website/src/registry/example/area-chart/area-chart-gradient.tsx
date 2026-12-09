"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardFooter, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"

const Y_BREAKPOINTS = [0, 1, 5, 10, 50] as const

function toPlotY(valueInMillions: number) {
	if (valueInMillions <= 0) return 0
	for (let i = 0; i < Y_BREAKPOINTS.length - 1; i++) {
		const low = Y_BREAKPOINTS[i]
		const high = Y_BREAKPOINTS[i + 1]
		if (valueInMillions <= high) {
			return i + (valueInMillions - low) / (high - low)
		}
	}
	return Y_BREAKPOINTS.length - 1
}

const rawData = [
	{
		month: "Jan",
		recurring: 4.2,
		recurringChange: "+10.4%",
		oneTime: 6.1,
		oneTimeChange: "+14.2%",
	},
	{
		month: "Feb",
		recurring: 9.8,
		recurringChange: "+19.6%",
		oneTime: 5.4,
		oneTimeChange: "+16.1%",
	},
	{
		month: "Mar",
		recurring: 14.5,
		recurringChange: "+25.3%",
		oneTime: 5.1,
		oneTimeChange: "+17.4%",
	},
	{
		month: "Apr",
		recurring: 10,
		recurringChange: "+22.7%",
		oneTime: 5,
		oneTimeChange: "+18.5%",
	},
	{
		month: "May",
		recurring: 5.8,
		recurringChange: "+15.2%",
		oneTime: 4.8,
		oneTimeChange: "+14.9%",
	},
	{
		month: "Jun",
		recurring: 3.6,
		recurringChange: "+9.4%",
		oneTime: 4.9,
		oneTimeChange: "+15.3%",
	},
	{
		month: "Jul",
		recurring: 3.2,
		recurringChange: "+7.8%",
		oneTime: 6.4,
		oneTimeChange: "+19.1%",
	},
	{
		month: "Aug",
		recurring: 3.5,
		recurringChange: "+8.9%",
		oneTime: 8.8,
		oneTimeChange: "+21.4%",
	},
	{
		month: "Sep",
		recurring: 4.9,
		recurringChange: "+12.1%",
		oneTime: 9.8,
		oneTimeChange: "+23.0%",
	},
	{
		month: "Oct",
		recurring: 5.8,
		recurringChange: "+14.6%",
		oneTime: 8.9,
		oneTimeChange: "+20.8%",
	},
	{
		month: "Nov",
		recurring: 5.5,
		recurringChange: "+13.8%",
		oneTime: 7.4,
		oneTimeChange: "+17.2%",
	},
	{
		month: "Dec",
		recurring: 5.1,
		recurringChange: "+12.5%",
		oneTime: 5.5,
		oneTimeChange: "+13.6%",
	},
]

const chartData = rawData.map((item) => ({
	...item,
	recurringPlot: toPlotY(item.recurring),
	oneTimePlot: toPlotY(item.oneTime),
}))

const chartConfig = {
	recurring: {
		label: "Subscriptions",
		color: "var(--color-primary)",
	},
	oneTime: {
		label: "Services",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function RevenueTooltip({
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
			label: chartConfig.recurring.label,
			color: "var(--color-recurring)",
			value: `$${point.recurring}M`,
		},
		{
			label: chartConfig.oneTime.label,
			color: "var(--color-oneTime)",
			value: `$${point.oneTime}M`,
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
					${Number((point.recurring + point.oneTime).toFixed(2))}M
				</span>
			</div>
		</div>
	)
}

export default function AreaChartGradient() {
	return (
		<Card className="border-soft flex h-90 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<span className="text-fg-secondary text-sm font-medium">
						Subscription vs services revenue
					</span>
					<span className="heading-5 tabular-nums">$154.0M</span>
				</div>
			</CardHeader>

			<CardContent className="min-h-0 w-full flex-1 p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 500, height: 250 }}
					className="aspect-auto h-full w-full">
					<AreaChart
						accessibilityLayer
						data={chartData}
						margin={{
							top: 8,
							right: 14,
							left: 4,
							bottom: 0,
						}}>
						<defs>
							<linearGradient
								id="fillRecurringGradient"
								x1="0"
								y1="0"
								x2="0"
								y2="1">
								<stop
									offset="5%"
									stopColor="var(--color-recurring)"
									stopOpacity={0.28}
								/>
								<stop
									offset="95%"
									stopColor="var(--color-recurring)"
									stopOpacity={0}
								/>
							</linearGradient>
							<linearGradient
								id="fillOneTimeGradient"
								x1="0"
								y1="0"
								x2="0"
								y2="1">
								<stop
									offset="5%"
									stopColor="var(--color-oneTime)"
									stopOpacity={0.32}
								/>
								<stop
									offset="95%"
									stopColor="var(--color-oneTime)"
									stopOpacity={0}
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
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<YAxis
							domain={[0, 4]}
							ticks={[0, 1, 2, 3, 4]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => {
								const label = Y_BREAKPOINTS[value]
								return label === 0 ? "0" : `${label}m`
							}}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<ChartTooltip
							cursor={{
								stroke: "var(--color-fg-tertiary)",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							content={<RevenueTooltip />}
						/>
						<Area
							dataKey="oneTimePlot"
							type="natural"
							fill="url(#fillOneTimeGradient)"
							stroke="var(--color-oneTime)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-oneTime)",
								strokeWidth: 2,
							}}
						/>
						<Area
							dataKey="recurringPlot"
							type="natural"
							fill="url(#fillRecurringGradient)"
							stroke="var(--color-recurring)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-recurring)",
								strokeWidth: 2,
							}}
						/>
					</AreaChart>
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
