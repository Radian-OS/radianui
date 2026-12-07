"use client"

import * as React from "react"
import { MapPin } from "lucide-react"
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

type SeasonKey = "spring" | "summer" | "winter"

type CityPoint = {
	metric: string
	lisbon: number
	berlin: number
}

const seasonData: Record<SeasonKey, CityPoint[]> = {
	spring: [
		{ metric: "Affordability", lisbon: 108, berlin: 122 },
		{ metric: "Weather", lisbon: 98, berlin: 96 },
		{ metric: "Nightlife", lisbon: 94, berlin: 110 },
		{ metric: "Walkability", lisbon: 118, berlin: 88 },
		{ metric: "Food", lisbon: 106, berlin: 82 },
		{ metric: "Safety", lisbon: 114, berlin: 102 },
	],
	summer: [
		{ metric: "Affordability", lisbon: 104, berlin: 128 },
		{ metric: "Weather", lisbon: 92, berlin: 124 },
		{ metric: "Nightlife", lisbon: 102, berlin: 100 },
		{ metric: "Walkability", lisbon: 124, berlin: 82 },
		{ metric: "Food", lisbon: 112, berlin: 76 },
		{ metric: "Safety", lisbon: 116, berlin: 104 },
	],
	winter: [
		{ metric: "Affordability", lisbon: 116, berlin: 126 },
		{ metric: "Weather", lisbon: 104, berlin: 68 },
		{ metric: "Nightlife", lisbon: 90, berlin: 114 },
		{ metric: "Walkability", lisbon: 115, berlin: 84 },
		{ metric: "Food", lisbon: 108, berlin: 80 },
		{ metric: "Safety", lisbon: 112, berlin: 101 },
	],
}

const chartConfig = {
	lisbon: {
		label: "Lisbon",
		color: "var(--color-primary)",
	},
	berlin: {
		label: "Berlin",
		color: "var(--color-primary-border)",
	},
} satisfies ChartConfig

function CityTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: CityPoint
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
			label: chartConfig.lisbon.label,
			color: "var(--color-lisbon)",
			value: point.lisbon,
		},
		{
			label: chartConfig.berlin.label,
			color: "var(--color-berlin)",
			value: point.berlin,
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
							{row.value} index
						</span>
					</div>
				))}
			</div>
		</div>
	)
}

export default function RadarChartLegend() {
	const [season, setSeason] = React.useState<SeasonKey>("summer")
	const data = seasonData[season]

	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-md shrink-0 flex-col items-center gap-5 rounded-xl border shadow-none">
			<CardHeader className="flex w-full flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-2.5">
					<div className="bg-fill1 border-soft-alpha flex size-8 items-center justify-center rounded-lg border">
						<MapPin className="text-fg-secondary size-4" />
					</div>
					<span className="text-fg text-base font-semibold">
						Travel index (100 = average)
					</span>
				</div>

				<Select
					value={season}
					onValueChange={(value) => setSeason(value as SeasonKey)}>
					<SelectTrigger size="sm" className="w-fit gap-1.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="spring">Spring</SelectItem>
						<SelectItem value="summer">Summer</SelectItem>
						<SelectItem value="winter">Winter</SelectItem>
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
							defaultIndex={season === "summer" ? 1 : undefined}
							cursor={false}
							content={<CityTooltip />}
						/>
						<PolarGrid stroke="var(--color-soft)" />
						<PolarAngleAxis
							dataKey="metric"
							tick={{ fill: "var(--color-fg-secondary)", fontSize: 12 }}
						/>
						<Radar
							dataKey="berlin"
							fill="var(--color-berlin)"
							fillOpacity={0.18}
							stroke="var(--color-berlin)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-berlin)",
								strokeWidth: 2,
							}}
						/>
						<Radar
							dataKey="lisbon"
							fill="var(--color-lisbon)"
							fillOpacity={0.14}
							stroke="var(--color-lisbon)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-lisbon)",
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
