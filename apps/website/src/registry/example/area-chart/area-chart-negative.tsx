"use client"

import * as React from "react"
import {
	Area,
	AreaChart,
	CartesianGrid,
	ReferenceLine,
	XAxis,
	YAxis,
} from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

type RangeKey = "3M" | "6M" | "12M"

const fullYearData = [
	{ month: "Jan", cashFlow: 1.4 },
	{ month: "Feb", cashFlow: 2.6 },
	{ month: "Mar", cashFlow: 3.1 },
	{ month: "Apr", cashFlow: 1.8 },
	{ month: "May", cashFlow: -1.2 },
	{ month: "Jun", cashFlow: -2.4 },
	{ month: "Jul", cashFlow: -1.9 },
	{ month: "Aug", cashFlow: -0.8 },
	{ month: "Sep", cashFlow: 1.1 },
	{ month: "Oct", cashFlow: -1.5 },
	{ month: "Nov", cashFlow: 2.4 },
	{ month: "Dec", cashFlow: 3.2 },
]

const rangeMeta: Record<RangeKey, { total: string; sliceCount: number }> = {
	"3M": { total: "$4.1M", sliceCount: 3 },
	"6M": { total: "$2.5M", sliceCount: 6 },
	"12M": { total: "$7.8M", sliceCount: 12 },
}

const chartConfig = {
	cashFlow: {
		label: "Net cash flow",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

function formatYAxisTick(value: number) {
	if (value === 0) return "$0"
	if (value < 0) return `-$${Math.abs(value)}M`
	return `$${value}M`
}

function CashFlowTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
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

	const isNegative = point.cashFlow < 0
	const dotColor = isNegative
		? "var(--color-primary-border)"
		: "var(--color-primary)"

	return (
		<div className="border-soft bg-bg flex min-w-44 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.month} 2027
			</span>
			<div className="flex flex-col gap-1">
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-2">
						<span
							className="size-2.5 shrink-0 rounded-[3px]"
							style={{ backgroundColor: dotColor }}
						/>
						<span className="text-fg-secondary text-xs font-medium">
							{chartConfig.cashFlow.label}
						</span>
					</div>
					<span className="text-fg text-xs font-medium tabular-nums">
						{isNegative
							? `-$${Math.abs(point.cashFlow).toFixed(2)}M`
							: `$${point.cashFlow.toFixed(2)}M`}
					</span>
				</div>
			</div>
		</div>
	)
}

export default function ChartAreaNegative() {
	const [range, setRange] = React.useState<RangeKey>("12M")
	const { total, sliceCount } = rangeMeta[range]
	const data = React.useMemo(
		() => fullYearData.slice(-sliceCount),
		[sliceCount]
	)

	const gradientOffset = React.useMemo(() => {
		const dataMax = Math.max(...data.map((item) => item.cashFlow))
		const dataMin = Math.min(...data.map((item) => item.cashFlow))
		if (dataMax <= 0) return 0
		if (dataMin >= 0) return 1
		return dataMax / (dataMax - dataMin)
	}, [data])

	return (
		<Card className="border-soft flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<span className="text-fg-secondary text-sm font-medium">
						Net cash flow
					</span>
					<span className="heading-5 tabular-nums">{total}</span>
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
					className="aspect-auto h-full w-full">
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
								id="fillCashFlowNegative"
								x1="0"
								y1="0"
								x2="0"
								y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-primary)"
									stopOpacity={0.24}
								/>
								<stop
									offset={gradientOffset}
									stopColor="var(--color-primary)"
									stopOpacity={0.04}
								/>
								<stop
									offset={gradientOffset}
									stopColor="var(--color-primary-border)"
									stopOpacity={0.08}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-primary-border)"
									stopOpacity={0.32}
								/>
							</linearGradient>
							<linearGradient
								id="strokeCashFlowNegative"
								x1="0"
								y1="0"
								x2="0"
								y2="1">
								<stop offset="0%" stopColor="var(--color-primary)" />
								<stop
									offset={gradientOffset}
									stopColor="var(--color-primary)"
								/>
								<stop
									offset={gradientOffset}
									stopColor="var(--color-primary-border)"
								/>
								<stop offset="100%" stopColor="var(--color-primary-border)" />
							</linearGradient>
						</defs>
						<CartesianGrid
							vertical={false}
							stroke="var(--color-soft)"
							strokeDasharray="4 4"
						/>
						<ReferenceLine y={0} stroke="var(--color-soft)" />
						<XAxis
							dataKey="month"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							interval={0}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<YAxis
							domain={[-4, 4]}
							ticks={[-4, -2, 0, 2, 4]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={formatYAxisTick}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<ChartTooltip
							cursor={{
								stroke: "var(--color-fg-tertiary)",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							content={<CashFlowTooltip />}
						/>
						<Area
							dataKey="cashFlow"
							type="monotone"
							baseValue={0}
							fill="url(#fillCashFlowNegative)"
							stroke="url(#strokeCashFlowNegative)"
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
