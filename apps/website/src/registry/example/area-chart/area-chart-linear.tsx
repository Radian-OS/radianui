"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

type RangeKey = "3M" | "6M" | "12M"

const fullYearData = [
	{ month: "Jan", cashFlow: 2.42, change: "+9.1%" },
	{ month: "Feb", cashFlow: 2.82, change: "+15.4%" },
	{ month: "Mar", cashFlow: 3.24, change: "+24.8%" },
	{ month: "Apr", cashFlow: 2.9, change: "+22.7%" },
	{ month: "May", cashFlow: 2.38, change: "+14.2%" },
	{ month: "Jun", cashFlow: 1.94, change: "+8.9%" },
	{ month: "Jul", cashFlow: 1.86, change: "+5.4%" },
	{ month: "Aug", cashFlow: 1.82, change: "+4.8%" },
	{ month: "Sep", cashFlow: 1.96, change: "+9.6%" },
	{ month: "Oct", cashFlow: 2.14, change: "+13.5%" },
	{ month: "Nov", cashFlow: 2.02, change: "+11.2%" },
	{ month: "Dec", cashFlow: 1.4, change: "+3.4%" },
]

const rangeMeta: Record<
	RangeKey,
	{ total: string; delta: string; sliceCount: number }
> = {
	"3M": { total: "$5.6M", delta: "+9%", sliceCount: 3 },
	"6M": { total: "$11.2M", delta: "+8%", sliceCount: 6 },
	"12M": { total: "$26.9M", delta: "+12%", sliceCount: 12 },
}

const chartConfig = {
	cashFlow: {
		label: "Monthly revenue",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

function CashFlowTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		value?: number
		payload?: (typeof fullYearData)[number]
	}>
}) {
	if (!active || !payload?.length) {
		return null
	}

	const point = payload[0]?.payload
	if (!point) {
		return null
	}

	return (
		<div className="border-soft bg-bg flex min-w-44 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.month}, 2027 · year-over-year
			</span>
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<span
						className="size-2.5 shrink-0 rounded-[3px]"
						style={{ backgroundColor: "var(--color-cashFlow)" }}
					/>
					<span className="text-fg text-sm font-medium tabular-nums">
						${point.cashFlow}M
					</span>
				</div>
				<span className="text-success-text text-xs font-medium tabular-nums">
					{point.change}
				</span>
			</div>
		</div>
	)
}

export default function ChartAreaLinear() {
	const [range, setRange] = React.useState<RangeKey>("12M")
	const { total, delta, sliceCount } = rangeMeta[range]
	const data = React.useMemo(
		() => fullYearData.slice(-sliceCount),
		[sliceCount]
	)

	return (
		<Card className="border-soft bg-fill1 flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-1.5 text-sm">
						<span className="text-fg-secondary font-medium">Revenue</span>
						<span className="text-fg-tertiary">2027</span>
					</div>
					<div className="flex items-baseline gap-2">
						<span className="heading-5 text-fg tabular-nums">{total}</span>
						<span className="text-success-text inline-flex items-center gap-0.5 text-xs font-medium tabular-nums">
							<ArrowUp className="size-3.5" />
							{delta}
						</span>
						<span className="text-fg-tertiary text-xs">vs. 2026</span>
					</div>
				</div>

				<Tabs
					value={range}
					onValueChange={(value) => setRange(value as RangeKey)}>
					<TabsList className="data-[orientation=horizontal]:h-8">
						{(["3M", "6M", "12M"] as const).map((item) => (
							<TabsTrigger
								key={item}
								value={item}
								className="px-2.5 py-1 text-xs">
								{item}
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>
			</CardHeader>

			<CardContent className="min-h-0 w-full flex-1 p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 500, height: 210 }}
					className="[&_.recharts-cartesian-axis-tick_text]:fill-fg-secondary aspect-auto h-full w-full">
					<AreaChart
						accessibilityLayer
						data={data}
						margin={{
							top: 8,
							right: 14,
							left: 4,
							bottom: 0,
						}}>
						<defs>
							<linearGradient
								id="fillCashFlowLinear"
								x1="0"
								y1="0"
								x2="0"
								y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-cashFlow)"
									stopOpacity={0.2}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-cashFlow)"
									stopOpacity={0.05}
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
							domain={[0, 4]}
							ticks={[0, 1, 2, 3, 4]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => `$${value}M`}
						/>
						<ChartTooltip
							defaultIndex={range === "12M" ? 3 : undefined}
							cursor={{
								stroke: "var(--color-fg-tertiary)",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							content={<CashFlowTooltip />}
						/>
						<Area
							dataKey="cashFlow"
							type="linear"
							fill="url(#fillCashFlowLinear)"
							stroke="var(--color-cashFlow)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-cashFlow)",
								strokeWidth: 2,
							}}
						/>
					</AreaChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
