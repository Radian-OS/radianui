"use client"

import { TrendingDown, TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardFooter, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"

const chartData = [
	{ month: "Jan", organic: 9.2, paid: 11.4 },
	{ month: "Feb", organic: 14.8, paid: 10.6 },
	{ month: "Mar", organic: 16.4, paid: 10.2 },
	{ month: "Apr", organic: 15.3, paid: 10 },
	{ month: "May", organic: 11.6, paid: 9.8 },
	{ month: "Jun", organic: 9.2, paid: 10.6 },
	{ month: "Jul", organic: 8.6, paid: 12.8 },
	{ month: "Aug", organic: 8.9, paid: 14.6 },
	{ month: "Sep", organic: 10.1, paid: 15 },
	{ month: "Oct", organic: 11, paid: 14.5 },
	{ month: "Nov", organic: 10.7, paid: 13.4 },
	{ month: "Dec", organic: 10.2, paid: 10.8 },
]

const chartConfig = {
	organic: {
		label: "Organic search",
		color: "var(--color-primary)",
		icon: TrendingUp,
	},
	paid: {
		label: "Paid campaigns",
		color: "var(--color-primary-border)",
		icon: TrendingDown,
	},
} satisfies ChartConfig

function TrafficIconsTooltip({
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
			label: chartConfig.organic.label,
			color: "var(--color-organic)",
			Icon: chartConfig.organic.icon,
			value: `${point.organic}k`,
		},
		{
			label: chartConfig.paid.label,
			color: "var(--color-paid)",
			Icon: chartConfig.paid.icon,
			value: `${point.paid}k`,
		},
	]

	return (
		<div className="border-soft bg-bg flex min-w-44 flex-col rounded-xl border shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<div className="flex flex-col gap-1.5 px-3 py-2.5">
				<span className="text-fg-secondary text-xs font-medium">
					{point.month}, 2027
				</span>
				<div className="flex flex-col gap-1">
					{rows.map(({ label, color, Icon, value }) => (
						<div
							key={label}
							className="flex items-center justify-between gap-4">
							<div className="flex items-center gap-1.5">
								<Icon className="size-3.5 shrink-0" style={{ color }} />
								<span className="text-fg-secondary text-xs font-medium">
									{label}
								</span>
							</div>
							<span className="text-fg text-xs font-medium tabular-nums">
								{value}
							</span>
						</div>
					))}
				</div>
			</div>
			<div className="border-soft flex items-center justify-between gap-4 border-t px-3 py-2">
				<span className="text-fg-secondary text-xs font-medium">Total</span>
				<span className="text-fg text-xs font-semibold tabular-nums">
					{Number((point.organic + point.paid).toFixed(2))}k
				</span>
			</div>
		</div>
	)
}

export default function AreaChartIcon() {
	return (
		<Card className="border-soft flex h-90 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<span className="text-fg-secondary text-sm font-medium">
						Website sessions by source
					</span>
					<span className="heading-5 tabular-nums">279.7k</span>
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
							<linearGradient id="fillOrganicIcons" x1="0" y1="0" x2="0" y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-organic)"
									stopOpacity={0.18}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-organic)"
									stopOpacity={0.04}
								/>
							</linearGradient>
							<linearGradient id="fillPaidIcons" x1="0" y1="0" x2="0" y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-paid)"
									stopOpacity={0.22}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-paid)"
									stopOpacity={0.04}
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
							domain={[0, 20]}
							ticks={[0, 5, 10, 15, 20]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => (value === 0 ? "0" : `${value}k`)}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<ChartTooltip
							cursor={{
								stroke: "var(--color-fg-tertiary)",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							content={<TrafficIconsTooltip />}
						/>
						<Area
							dataKey="paid"
							type="natural"
							fill="url(#fillPaidIcons)"
							stroke="var(--color-paid)"
							strokeWidth={1.5}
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
							fill="url(#fillOrganicIcons)"
							stroke="var(--color-organic)"
							strokeWidth={1.5}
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

			<CardFooter className="flex w-full items-center justify-center gap-5 p-0">
				{Object.entries(chartConfig).map(([key, item]) => {
					const Icon = item.icon
					return (
						<div key={key} className="flex items-center gap-1.5">
							<Icon
								className="size-3.5 shrink-0"
								style={{ color: item.color }}
							/>
							<span className="text-fg-secondary text-xs font-medium">
								{item.label}
							</span>
						</div>
					)
				})}
			</CardFooter>
		</Card>
	)
}
