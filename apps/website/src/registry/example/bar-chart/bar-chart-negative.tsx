"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	LabelList,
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

type RangeKey = "1W" | "1M" | "6M"

type CashFlowPoint = {
	label: string
	cashFlow: number
}

const rangeData: Record<
	RangeKey,
	{
		total: string
		delta: string
		data: CashFlowPoint[]
	}
> = {
	"1W": {
		total: "$1.4M",
		delta: "+12.4%",
		data: [
			{ label: "Sun", cashFlow: 1.2 },
			{ label: "Mon", cashFlow: -1.8 },
			{ label: "Tue", cashFlow: 2.1 },
			{ label: "Wed", cashFlow: 1.5 },
			{ label: "Thu", cashFlow: -2.4 },
			{ label: "Fri", cashFlow: 2.8 },
			{ label: "Sat", cashFlow: -2.0 },
		],
	},
	"1M": {
		total: "$5.1M",
		delta: "+28.9%",
		data: [
			{ label: "Jan", cashFlow: 1.6 },
			{ label: "Feb", cashFlow: 3.2 },
			{ label: "Mar", cashFlow: -3.1 },
			{ label: "Apr", cashFlow: 2.3 },
			{ label: "May", cashFlow: -2.0 },
			{ label: "Jun", cashFlow: -1.2 },
			{ label: "Jul", cashFlow: 2.8 },
			{ label: "Aug", cashFlow: 1.2 },
			{ label: "Sep", cashFlow: -1.8 },
			{ label: "Oct", cashFlow: -2.0 },
			{ label: "Nov", cashFlow: 1.5 },
			{ label: "Dec", cashFlow: 2.6 },
		],
	},
	"6M": {
		total: "$6.9M",
		delta: "+19.6%",
		data: [
			{ label: "Jul", cashFlow: 2.8 },
			{ label: "Aug", cashFlow: 1.2 },
			{ label: "Sep", cashFlow: -1.8 },
			{ label: "Oct", cashFlow: -2.0 },
			{ label: "Nov", cashFlow: 3.1 },
			{ label: "Dec", cashFlow: 3.6 },
		],
	},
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

function formatBarLabel(value: string | number | boolean | null | undefined) {
	const numeric = Number(value)
	if (Number.isNaN(numeric)) return String(value ?? "")
	return `${numeric < 0 ? "-" : ""}$${Math.abs(numeric).toFixed(1)}M`
}

function CashFlowTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: CashFlowPoint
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
				{point.label} 2027
			</span>
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<span
						className="size-2.5 shrink-0 rounded-[3px]"
						style={{ backgroundColor: dotColor }}
					/>
					<span className="text-fg-secondary text-xs font-medium">
						Net cash flow
					</span>
				</div>
				<span className="text-fg text-xs font-medium tabular-nums">
					{isNegative
						? `-$${Math.abs(point.cashFlow).toFixed(1)}M`
						: `$${point.cashFlow.toFixed(1)}M`}
				</span>
			</div>
		</div>
	)
}

export default function BarChartNegative() {
	const [range, setRange] = React.useState<RangeKey>("1M")
	const { total, delta, data } = rangeData[range]

	return (
		<Card className="border-soft bg-fill1 flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-1.5 text-sm">
						<span className="text-fg-secondary font-medium">Net cash flow</span>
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
						{(["1W", "1M", "6M"] as const).map((item) => (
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
					<BarChart
						accessibilityLayer
						data={data}
						margin={{
							top: 18,
							right: 8,
							left: 4,
							bottom: 8,
						}}>
						<CartesianGrid
							vertical={false}
							stroke="var(--color-soft)"
							strokeDasharray="4 4"
						/>
						<ReferenceLine y={0} stroke="var(--color-soft)" />
						<XAxis
							dataKey="label"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							interval={0}
						/>
						<YAxis
							domain={[-4, 4]}
							ticks={[-4, -2, 0, 2, 4]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={formatYAxisTick}
						/>
						<ChartTooltip
							defaultIndex={range === "1M" ? 3 : undefined}
							cursor={false}
							content={<CashFlowTooltip />}
						/>
						<Bar dataKey="cashFlow" radius={4} barSize={20}>
							<LabelList
								position="top"
								offset={6}
								className="fill-fg-secondary"
								fontSize={10}
								formatter={formatBarLabel}
							/>
							{data.map((item) => (
								<Cell
									key={item.label}
									fill={
										item.cashFlow >= 0
											? "var(--color-primary)"
											: "var(--color-primary-border)"
									}
								/>
							))}
						</Bar>
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
