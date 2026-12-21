"use client"

import { Scatter, ScatterChart, XAxis, YAxis, usePlotArea } from "recharts"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { cn } from "@/lib/utils"
import { Divider } from "@/registry/ui/divider"

type HeatmapLevel = 0 | 1 | 2 | 3 | 4

type HeatmapPoint = {
	day: string
	dayIndex: number
	hour: string
	hourIndex: number
	requests: number
	level: HeatmapLevel
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const HOURS = ["12 AM", "4 AM", "8 AM", "12 PM", "4 PM", "8 PM", "11 PM"]

const LEVEL_COLORS: Record<HeatmapLevel, string> = {
	0: "var(--color-chart-primary-accent)",
	1: "var(--color-chart-primary-focus)",
	2: "var(--color-chart-primary-border)",
	3: "var(--color-chart-primary-text)",
	4: "var(--color-chart-primary)",
}

// Rows correspond to HOURS (top to bottom: midnight through late evening), columns to DAYS (Sun .. Sat)
const PATTERN: HeatmapLevel[][] = [
	[4, 0, 2, 4, 0, 2, 0],
	[0, 0, 2, 1, 0, 0, 2],
	[0, 1, 1, 3, 0, 2, 1],
	[1, 1, 1, 1, 1, 1, 2],
	[4, 1, 0, 0, 2, 0, 2],
	[0, 0, 2, 0, 1, 3, 1],
	[3, 0, 2, 0, 1, 1, 1],
]

const heatmapData: HeatmapPoint[] = HOURS.flatMap((hour, hIndex) =>
	DAYS.map((day, dIndex) => {
		const level = PATTERN[hIndex][dIndex]
		const requests =
			level === 4
				? 340 + ((dIndex * 19 + hIndex * 11) % 60)
				: level === 3
					? 240 + ((dIndex * 17 + hIndex * 13) % 50)
					: level === 2
						? 160 + ((dIndex * 13 + hIndex * 7) % 45)
						: level === 1
							? 110 + ((dIndex * 11 + hIndex * 5) % 35)
							: 18 + ((dIndex * 7 + hIndex * 3) % 25)

		return {
			day,
			dayIndex: dIndex,
			hour,
			hourIndex: HOURS.length - 1 - hIndex,
			requests,
			level,
		}
	})
)

const chartConfig = {
	requests: {
		label: "API requests",
		color: "var(--color-chart-primary)",
	},
} satisfies ChartConfig

const CELL_GAP = 5

function HeatmapCell(props: {
	cx?: number
	cy?: number
	payload?: HeatmapPoint
}) {
	const { cx, cy, payload } = props
	const plotArea = usePlotArea()
	if (cx == null || cy == null || !payload) return null

	const width = plotArea
		? Math.max(plotArea.width / DAYS.length - CELL_GAP, 4)
		: 54
	const height = plotArea
		? Math.max(plotArea.height / HOURS.length - CELL_GAP, 4)
		: 22
	const fill = LEVEL_COLORS[payload.level]

	return (
		<rect
			x={cx - width / 2}
			y={cy - height / 2}
			width={width}
			height={height}
			rx={5}
			ry={5}
			fill={fill}
			className="transition-opacity hover:opacity-80"
		/>
	)
}

export default function HeatmapPreview() {
	return (
		<Card className="border-soft flex w-full max-w-135 shrink-0 flex-col gap-0 rounded-xl border p-0 shadow-none">
			<CardHeader className="flex w-full flex-col items-start gap-0.5 px-5 py-4">
				<CardTitle className="text-fg text-base font-semibold">
					API request volume
				</CardTitle>
				<CardDescription className="text-fg-secondary text-sm">
					Requests by day and time throughout the day.
				</CardDescription>
			</CardHeader>
			<Divider />
			<CardContent className="w-full p-5">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 492, height: 224 }}
					className="h-56 w-full">
					<ScatterChart margin={{ top: 10, right: 16, bottom: 4, left: 4 }}>
						<XAxis
							type="number"
							dataKey="dayIndex"
							domain={[-0.5, 6.5]}
							ticks={[0, 1, 2, 3, 4, 5, 6]}
							tickFormatter={(val) => DAYS[val] ?? ""}
							tickLine={false}
							axisLine={false}
							tick={{ fontSize: 12, fill: "var(--color-fg-secondary)" }}
						/>
						<YAxis
							type="number"
							dataKey="hourIndex"
							domain={[-0.5, 6.5]}
							ticks={[0, 1, 2, 3, 4, 5, 6]}
							tickFormatter={(val) =>
								(HOURS[HOURS.length - 1 - val] ?? "").replace(" ", "\u00a0")
							}
							tickLine={false}
							axisLine={false}
							width={44}
							tick={{ fontSize: 12, fill: "var(--color-fg-secondary)" }}
						/>
						<ChartTooltip
							cursor={false}
							offset={0}
							isAnimationActive={false}
							animationDuration={0}
							allowEscapeViewBox={{ x: true, y: true }}
							content={({ active, payload }) => {
								if (!active || !payload?.length) return null
								const data = payload[0].payload as HeatmapPoint
								return (
									<div
										className={cn(
											"border-soft bg-bg pointer-events-none flex min-w-32 -translate-y-[calc(100%+8px)] flex-col gap-1.5 rounded-lg border px-3 py-2 shadow-md",
											data.dayIndex <= 1
												? "translate-x-2"
												: data.dayIndex >= 5
													? "-translate-x-[calc(100%+8px)]"
													: "-translate-x-1/2"
										)}>
										<span className="text-fg-secondary text-xs font-medium">
											{data.day}, {data.hour}
										</span>
										<div className="flex items-center gap-2">
											<span
												className="size-2.5 shrink-0 rounded-[3px]"
												style={{ backgroundColor: LEVEL_COLORS[data.level] }}
											/>
											<span className="text-fg text-xs font-medium tabular-nums">
												{data.requests.toLocaleString()} requests
											</span>
										</div>
									</div>
								)
							}}
						/>
						<Scatter
							data={heatmapData}
							shape={<HeatmapCell />}
							isAnimationActive={false}
						/>
					</ScatterChart>
				</ChartContainer>
			</CardContent>
			<Divider />
			<CardFooter className="flex w-full items-center justify-start gap-2 px-5 py-4">
				<span className="text-fg-secondary text-xs">Less Activity</span>
				<div className="flex items-center gap-1.5">
					{([0, 1, 2, 3, 4] as HeatmapLevel[]).map((level) => (
						<span
							key={level}
							className="size-3.5 rounded-[3px]"
							style={{ backgroundColor: LEVEL_COLORS[level] }}
						/>
					))}
				</div>
				<span className="text-fg-secondary text-xs">More Activity</span>
			</CardFooter>
		</Card>
	)
}
