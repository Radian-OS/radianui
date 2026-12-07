"use client"

import * as React from "react"
import { Spade } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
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

type RangeKey = "7d" | "30d" | "90d"

type TraitPoint = {
	trait: string
	jake: number
}

const rangeData: Record<RangeKey, TraitPoint[]> = {
	"7d": [
		{ trait: "Aggression", jake: 68 },
		{ trait: "Bluffing", jake: 58 },
		{ trait: "Risk control", jake: 61 },
		{ trait: "Tilt control", jake: 70 },
		{ trait: "Patience", jake: 64 },
		{ trait: "Hand reading", jake: 66 },
	],
	"30d": [
		{ trait: "Aggression", jake: 64 },
		{ trait: "Bluffing", jake: 51 },
		{ trait: "Risk control", jake: 62 },
		{ trait: "Tilt control", jake: 76 },
		{ trait: "Patience", jake: 68 },
		{ trait: "Hand reading", jake: 72 },
	],
	"90d": [
		{ trait: "Aggression", jake: 71 },
		{ trait: "Bluffing", jake: 55 },
		{ trait: "Risk control", jake: 66 },
		{ trait: "Tilt control", jake: 64 },
		{ trait: "Patience", jake: 73 },
		{ trait: "Hand reading", jake: 68 },
	],
}

const chartConfig = {
	jake: {
		label: "Jake R.",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

function PlaystyleTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: TraitPoint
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
		<div className="border-soft bg-bg flex min-w-36 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.trait}
			</span>
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<span
						className="size-2.5 shrink-0 rounded-[3px]"
						style={{ backgroundColor: "var(--color-jake)" }}
					/>
					<span className="text-fg-secondary text-xs font-medium">
						{chartConfig.jake.label}
					</span>
				</div>
				<span className="text-fg text-xs font-medium tabular-nums">
					{point.jake}/100
				</span>
			</div>
		</div>
	)
}

export default function RadarChartGridFill() {
	const [range, setRange] = React.useState<RangeKey>("30d")
	const data = rangeData[range]

	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-md shrink-0 flex-col items-center gap-5 rounded-xl border shadow-none">
			<CardHeader className="flex w-full flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-2.5">
					<div className="bg-fill1 border-soft-alpha flex size-8 items-center justify-center rounded-lg border">
						<Spade className="text-fg-secondary size-4" />
					</div>
					<span className="text-fg text-base font-semibold">
						Poker player profile
					</span>
				</div>

				<Select
					value={range}
					onValueChange={(value) => setRange(value as RangeKey)}>
					<SelectTrigger size="sm" className="w-fit gap-1.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="7d">7 Days</SelectItem>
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
							defaultIndex={range === "30d" ? 1 : undefined}
							cursor={false}
							content={<PlaystyleTooltip />}
						/>
						<PolarGrid
							className="fill-(--color-jake) opacity-15"
							gridType="circle"
							radialLines={false}
							stroke="none"
						/>
						<PolarAngleAxis
							dataKey="trait"
							tick={{ fill: "var(--color-fg-secondary)", fontSize: 12 }}
						/>
						<Radar
							dataKey="jake"
							fill="var(--color-jake)"
							fillOpacity={0.14}
							stroke="var(--color-jake)"
							strokeWidth={1.5}
							dot={false}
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
		</Card>
	)
}
