"use client"

import * as React from "react"
import { Moon } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"
import { Card, CardContent, CardFooter, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"

type RangeKey = "1w" | "30d" | "90d"

type SleepPoint = {
	metric: string
	jake: number
	anna: number
}

const rangeData: Record<RangeKey, SleepPoint[]> = {
	"1w": [
		{ metric: "Sleep duration", jake: 64, anna: 78 },
		{ metric: "Deep sleep", jake: 51, anna: 72 },
		{ metric: "Schedule consistency", jake: 62, anna: 60 },
		{ metric: "REM sleep", jake: 76, anna: 49 },
		{ metric: "Sleep onset", jake: 68, anna: 44 },
		{ metric: "Recovery", jake: 72, anna: 63 },
	],
	"30d": [
		{ metric: "Sleep duration", jake: 68, anna: 74 },
		{ metric: "Deep sleep", jake: 58, anna: 64 },
		{ metric: "Schedule consistency", jake: 65, anna: 57 },
		{ metric: "REM sleep", jake: 71, anna: 53 },
		{ metric: "Sleep onset", jake: 64, anna: 50 },
		{ metric: "Recovery", jake: 69, anna: 61 },
	],
	"90d": [
		{ metric: "Sleep duration", jake: 72, anna: 76 },
		{ metric: "Deep sleep", jake: 55, anna: 69 },
		{ metric: "Schedule consistency", jake: 67, anna: 59 },
		{ metric: "REM sleep", jake: 69, anna: 55 },
		{ metric: "Sleep onset", jake: 71, anna: 48 },
		{ metric: "Recovery", jake: 70, anna: 62 },
	],
}

const chartConfig = {
	jake: {
		label: "Jake R.",
		color: "var(--color-primary)",
	},
	anna: {
		label: "Anna M.",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function SleepTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: SleepPoint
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
			label: chartConfig.jake.label,
			color: "var(--color-jake)",
			value: point.jake,
		},
		{
			label: chartConfig.anna.label,
			color: "var(--color-anna)",
			value: point.anna,
		},
	]

	return (
		<div className="border-soft bg-bg flex min-w-36 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.metric}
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
							{row.value}/100
						</span>
					</div>
				))}
			</div>
		</div>
	)
}

export default function RadarChartLine() {
	const [range, setRange] = React.useState<RangeKey>("1w")
	const data = rangeData[range]

	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-md shrink-0 flex-col items-center gap-5 rounded-xl border shadow-none">
			<CardHeader className="flex w-full flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-2.5">
					<div className="bg-fill1 border-soft-alpha flex size-8 items-center justify-center rounded-lg border">
						<Moon className="text-fg-secondary size-4" />
					</div>
					<span className="text-fg text-base font-semibold">
						Sleep quality scores
					</span>
				</div>

				<Select
					value={range}
					onValueChange={(value) => setRange(value as RangeKey)}>
					<SelectTrigger size="sm" className="w-fit gap-1.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="1w">1 Week</SelectItem>
						<SelectItem value="30d">30 Days</SelectItem>
						<SelectItem value="90d">90 Days</SelectItem>
					</SelectContent>
				</Select>
			</CardHeader>

			<Divider />

			<CardContent className="flex w-full items-center justify-center">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 410, height: 260 }}
					className="aspect-auto h-65 w-full">
					<RadarChart data={data}>
						<ChartTooltip
							defaultIndex={range === "1w" ? 1 : undefined}
							cursor={false}
							content={<SleepTooltip />}
						/>
						<PolarGrid stroke="var(--color-soft)" />
						<PolarAngleAxis
							dataKey="metric"
							tick={{ fill: "var(--color-fg-secondary)", fontSize: 12 }}
						/>
						<Radar
							dataKey="anna"
							fill="var(--color-anna)"
							fillOpacity={0}
							stroke="var(--color-anna)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-anna)",
								strokeWidth: 2,
							}}
						/>
						<Radar
							dataKey="jake"
							fill="var(--color-jake)"
							fillOpacity={0}
							stroke="var(--color-jake)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-jake)",
								strokeWidth: 2,
							}}
						/>
					</RadarChart>
				</ChartContainer>
			</CardContent>

			<Divider />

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
