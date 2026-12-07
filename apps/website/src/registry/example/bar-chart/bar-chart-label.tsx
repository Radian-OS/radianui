"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

type RangeKey = "1W" | "1M" | "6M"

type SignupPoint = {
	label: string
	signups: number
	change: string
}

const rangeData: Record<
	RangeKey,
	{
		total: string
		delta: string
		domain: [number, number]
		ticks: number[]
		data: SignupPoint[]
	}
> = {
	"1W": {
		total: "7,426",
		delta: "+4.1%",
		domain: [0, 2000],
		ticks: [0, 500, 1000, 1500, 2000],
		data: [
			{ label: "Sun", signups: 741, change: "+1.2%" },
			{ label: "Mon", signups: 1004, change: "+1.7%" },
			{ label: "Tue", signups: 721, change: "+0.9%" },
			{ label: "Wed", signups: 1240, change: "+3.4%" },
			{ label: "Thu", signups: 1629, change: "+5.8%" },
			{ label: "Fri", signups: 1700, change: "+6.1%" },
			{ label: "Sat", signups: 391, change: "+0.6%" },
		],
	},
	"1M": {
		total: "36,420",
		delta: "+6.4%",
		domain: [0, 12000],
		ticks: [0, 3000, 6000, 9000, 12000],
		data: [
			{ label: "Wk 1", signups: 7850, change: "+4.2%" },
			{ label: "Wk 2", signups: 9120, change: "+6.8%" },
			{ label: "Wk 3", signups: 8640, change: "+5.1%" },
			{ label: "Wk 4", signups: 10810, change: "+8.9%" },
		],
	},
	"6M": {
		total: "218.4k",
		delta: "+11.2%",
		domain: [0, 60000],
		ticks: [0, 15000, 30000, 45000, 60000],
		data: [
			{ label: "Jan", signups: 28400, change: "+7.4%" },
			{ label: "Feb", signups: 34200, change: "+9.8%" },
			{ label: "Mar", signups: 38900, change: "+12.1%" },
			{ label: "Apr", signups: 36100, change: "+10.6%" },
			{ label: "May", signups: 41200, change: "+13.4%" },
			{ label: "Jun", signups: 39600, change: "+11.9%" },
		],
	},
}

const chartConfig = {
	signups: {
		label: "New account signups",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function formatYAxisTick(value: number) {
	if (value === 0) return "0"
	if (value >= 1000) return `${value / 1000}k`
	return String(value)
}

function formatBarLabel(value: string | number | boolean | null | undefined) {
	const numeric = Number(value)
	if (Number.isNaN(numeric)) return String(value ?? "")
	if (numeric >= 10000) return `${Math.round(numeric / 1000)}k`
	return numeric.toLocaleString()
}

function SignupsTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: SignupPoint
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
				{point.label} 2027
			</span>
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<span
						className="size-2.5 shrink-0 rounded-[3px]"
						style={{ backgroundColor: "var(--color-signups)" }}
					/>
					<span className="text-fg text-sm font-medium tabular-nums">
						{point.signups.toLocaleString()}
					</span>
				</div>
				<span className="text-success-text text-xs font-medium tabular-nums">
					{point.change}
				</span>
			</div>
		</div>
	)
}

export default function BarChartLabel() {
	const [range, setRange] = React.useState<RangeKey>("1W")
	const { total, delta, domain, ticks, data } = rangeData[range]

	return (
		<Card className="border-soft bg-fill1 flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-1.5 text-sm">
						<span className="text-fg-secondary font-medium">
							New account signups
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
						margin={{
							top: 20,
							right: 8,
							left: 4,
							bottom: 0,
						}}>
						<CartesianGrid vertical={false} stroke="var(--color-soft)" />
						<XAxis
							dataKey="label"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
						/>
						<YAxis
							domain={domain}
							ticks={ticks}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={formatYAxisTick}
						/>
						<ChartTooltip
							defaultIndex={range === "1W" ? 1 : undefined}
							cursor={false}
							content={<SignupsTooltip />}
						/>
						<Bar
							dataKey="signups"
							fill="var(--color-signups)"
							radius={[4, 4, 0, 0]}
							barSize={28}>
							<LabelList
								position="top"
								offset={8}
								className="fill-fg-secondary"
								fontSize={12}
								formatter={formatBarLabel}
							/>
						</Bar>
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
