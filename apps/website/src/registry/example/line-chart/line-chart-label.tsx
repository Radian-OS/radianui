"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import {
	CartesianGrid,
	LabelList,
	Line,
	LineChart,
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
	{ month: "Jan", cashFlow: 2.3, change: "+11.2%" },
	{ month: "Feb", cashFlow: 3, change: "+18.4%" },
	{ month: "Mar", cashFlow: 3.22, change: "+24.1%" },
	{ month: "Apr", cashFlow: 3.11, change: "+22.7%" },
	{ month: "May", cashFlow: 2.38, change: "+14.5%" },
	{ month: "Jun", cashFlow: 2.05, change: "+10.6%" },
	{ month: "Jul", cashFlow: 1.78, change: "+4.2%" },
	{ month: "Aug", cashFlow: 1.8, change: "+5.6%" },
	{ month: "Sep", cashFlow: 1.96, change: "+10.3%" },
	{ month: "Oct", cashFlow: 1.9, change: "+9.4%" },
	{ month: "Nov", cashFlow: 1.75, change: "+7.1%" },
	{ month: "Dec", cashFlow: 1.65, change: "+5.8%" },
]

const rangeMeta: Record<
	RangeKey,
	{ total: string; delta: string; sliceCount: number }
> = {
	"3M": { total: "$5.3M", delta: "+7%", sliceCount: 3 },
	"6M": { total: "$10.8M", delta: "+8%", sliceCount: 6 },
	"12M": { total: "$26.9M", delta: "+12%", sliceCount: 12 },
}

const chartConfig = {
	cashFlow: {
		label: "Monthly revenue",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

function formatPointLabel(value: string | number | boolean | null | undefined) {
	const numeric = Number(value)
	if (Number.isNaN(numeric)) return String(value ?? "")
	return `$${Number(numeric.toFixed(1))}M`
}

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
						${point.cashFlow.toFixed(2)}M
					</span>
				</div>
				<span className="text-success-text text-xs font-medium tabular-nums">
					{point.change}
				</span>
			</div>
		</div>
	)
}

export default function LineChartLabel() {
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
					<LineChart
						accessibilityLayer
						data={data}
						margin={{
							top: 20,
							right: 20,
							left: 4,
							bottom: 0,
						}}>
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
						<Line
							dataKey="cashFlow"
							type="natural"
							stroke="var(--color-cashFlow)"
							strokeWidth={1.5}
							dot={{
								r: 3,
								fill: "var(--color-cashFlow)",
								strokeWidth: 0,
							}}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-cashFlow)",
								strokeWidth: 2,
							}}>
							<LabelList
								position="top"
								offset={8}
								className="fill-fg-secondary"
								fontSize={10}
								formatter={formatPointLabel}
							/>
						</Line>
					</LineChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
