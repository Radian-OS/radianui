"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

type RangeKey = "1W" | "1M" | "6M"

type ChannelPoint = {
	channel: string
	traffic: number
	change: string
}

const rangeData: Record<
	RangeKey,
	{
		total: string
		delta: string
		domain: [number, number]
		ticks: number[]
		data: ChannelPoint[]
	}
> = {
	"1W": {
		total: "230k",
		delta: "+15.8%",
		domain: [0, 100000],
		ticks: [0, 20000, 40000, 60000, 80000, 100000],
		data: [
			{ channel: "Organic", traffic: 34000, change: "+11.4%" },
			{ channel: "Direct", traffic: 43000, change: "+14.2%" },
			{ channel: "Referral", traffic: 34000, change: "+9.8%" },
			{ channel: "Social", traffic: 51000, change: "+17.6%" },
			{ channel: "Email", traffic: 68000, change: "+21.3%" },
		],
	},
	"1M": {
		total: "708k",
		delta: "+18.4%",
		domain: [0, 250000],
		ticks: [0, 50000, 100000, 150000, 200000, 250000],
		data: [
			{ channel: "Organic", traffic: 112000, change: "+14.1%" },
			{ channel: "Direct", traffic: 138000, change: "+16.5%" },
			{ channel: "Referral", traffic: 96000, change: "+10.9%" },
			{ channel: "Social", traffic: 164000, change: "+19.8%" },
			{ channel: "Email", traffic: 198000, change: "+23.2%" },
		],
	},
	"6M": {
		total: "3.42M",
		delta: "+24.1%",
		domain: [0, 1000000],
		ticks: [0, 200000, 400000, 600000, 800000, 1000000],
		data: [
			{ channel: "Organic", traffic: 580000, change: "+18.6%" },
			{ channel: "Direct", traffic: 690000, change: "+21.4%" },
			{ channel: "Referral", traffic: 460000, change: "+14.8%" },
			{ channel: "Social", traffic: 780000, change: "+25.9%" },
			{ channel: "Email", traffic: 910000, change: "+29.3%" },
		],
	},
}

const chartConfig = {
	traffic: {
		label: "Website sessions",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function formatXAxisTick(value: number) {
	if (value === 0) return "0k"
	if (value >= 1000000) return `${value / 1000000}M`
	return `${value / 1000}k`
}

function ChannelTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: ChannelPoint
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
				{point.channel} sessions · 2027
			</span>
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<span
						className="size-2.5 shrink-0 rounded-[3px]"
						style={{ backgroundColor: "var(--color-traffic)" }}
					/>
					<span className="text-fg text-sm font-medium tabular-nums">
						{point.traffic.toLocaleString()}
					</span>
				</div>
				<span className="text-success-text text-xs font-medium tabular-nums">
					{point.change}
				</span>
			</div>
		</div>
	)
}

export default function BarChartHorizontal() {
	const [range, setRange] = React.useState<RangeKey>("1W")
	const { total, delta, domain, ticks, data } = rangeData[range]

	return (
		<Card className="border-soft bg-fill1 flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-1.5 text-sm">
						<span className="text-fg-secondary font-medium">
							Website sessions by channel
						</span>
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
						layout="vertical"
						margin={{
							top: 4,
							right: 16,
							left: 4,
							bottom: 0,
						}}>
						<CartesianGrid
							horizontal={false}
							stroke="var(--color-soft)"
							strokeDasharray="4 4"
						/>
						<XAxis
							type="number"
							domain={domain}
							ticks={ticks}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							tickFormatter={formatXAxisTick}
						/>
						<YAxis
							dataKey="channel"
							type="category"
							tickLine={false}
							axisLine={{ stroke: "var(--color-soft)" }}
							tickMargin={10}
							width="auto"
						/>
						<ChartTooltip
							defaultIndex={range === "1W" ? 1 : undefined}
							cursor={false}
							content={<ChannelTooltip />}
						/>
						<Bar
							dataKey="traffic"
							fill="var(--color-traffic)"
							radius={[0, 4, 4, 0]}
							barSize={16}
						/>
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
