"use client"

import * as React from "react"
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

type LevelKey = "24" | "42" | "60"

type StatPoint = {
	stat: string
	value: number
}

const levelData: Record<LevelKey, StatPoint[]> = {
	"24": [
		{ stat: "Communication", value: 36 },
		{ stat: "Problem solving", value: 64 },
		{ stat: "Technical skills", value: 48 },
		{ stat: "Execution", value: 58 },
		{ stat: "Collaboration", value: 41 },
		{ stat: "Reliability", value: 52 },
	],
	"42": [
		{ stat: "Communication", value: 48 },
		{ stat: "Problem solving", value: 92 },
		{ stat: "Technical skills", value: 66 },
		{ stat: "Execution", value: 85 },
		{ stat: "Collaboration", value: 54 },
		{ stat: "Reliability", value: 71 },
	],
	"60": [
		{ stat: "Communication", value: 62 },
		{ stat: "Problem solving", value: 98 },
		{ stat: "Technical skills", value: 79 },
		{ stat: "Execution", value: 94 },
		{ stat: "Collaboration", value: 68 },
		{ stat: "Reliability", value: 84 },
	],
}

const chartConfig = {
	value: {
		label: "Jordan R.",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

function BuildTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: StatPoint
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
				{point.stat}
			</span>
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2">
					<span
						className="size-2.5 shrink-0 rounded-[3px]"
						style={{ backgroundColor: "var(--color-value)" }}
					/>
					<span className="text-fg-secondary text-xs font-medium">
						{chartConfig.value.label}
					</span>
				</div>
				<span className="text-fg text-xs font-medium tabular-nums">
					{point.value}/100
				</span>
			</div>
		</div>
	)
}

export default function RadarChartLabel() {
	const [level, setLevel] = React.useState<LevelKey>("42")
	const data = levelData[level]

	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-md shrink-0 flex-col items-center gap-5 rounded-xl border shadow-none">
			<CardHeader className="flex w-full flex-row items-center justify-between gap-4">
				<span className="text-fg text-base font-semibold">
					Employee competency profile
				</span>

				<Select
					value={level}
					onValueChange={(value) => setLevel(value as LevelKey)}>
					<SelectTrigger size="sm" className="w-fit gap-1.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="24">Associate</SelectItem>
						<SelectItem value="42">Mid-level</SelectItem>
						<SelectItem value="60">Senior</SelectItem>
					</SelectContent>
				</Select>
			</CardHeader>

			<Divider />

			<CardContent className="flex w-full items-center justify-center">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 410, height: 270 }}
					className="aspect-auto h-68 w-full">
					<RadarChart
						data={data}
						margin={{
							top: 20,
							right: 24,
							bottom: 20,
							left: 24,
						}}>
						<ChartTooltip
							defaultIndex={level === "42" ? 1 : undefined}
							cursor={false}
							content={<BuildTooltip />}
						/>
						<PolarGrid stroke="var(--color-soft)" />
						<PolarAngleAxis
							dataKey="stat"
							tick={({ x, y, textAnchor, index }) => {
								const point = data[index]
								if (!point) return <g />
								const yValue = typeof y === "number" ? y : 0

								return (
									<text
										x={x}
										y={yValue + (index === 0 ? -12 : 0)}
										textAnchor={textAnchor}
										fontSize={12}>
										<tspan className="fill-fg-secondary">{point.stat}</tspan>
										<tspan
											x={x}
											dy="1rem"
											className="fill-fg font-semibold tabular-nums">
											{point.value}
										</tspan>
									</text>
								)
							}}
						/>
						<Radar
							dataKey="value"
							fill="var(--color-value)"
							fillOpacity={0.14}
							stroke="var(--color-value)"
							strokeWidth={1.5}
							dot={false}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-value)",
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
