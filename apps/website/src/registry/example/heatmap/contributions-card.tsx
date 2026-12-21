"use client"

import * as React from "react"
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

type ContributionPoint = {
	date: string
	week: number
	dayIndex: number
	count: number
	level: 0 | 1 | 2 | 3 | 4
}

const MONTH_TICKS = [0, 5, 9, 13, 18, 22, 26, 31, 35, 39, 44, 48]
const WEEKS_TO_SHOW = 30
const MONTH_NAMES: Record<number, string> = {
	0: "Jan",
	5: "Feb",
	9: "Mar",
	13: "Apr",
	18: "May",
	22: "Jun",
	26: "Jul",
	31: "Aug",
	35: "Sep",
	39: "Oct",
	44: "Nov",
	48: "Dec",
}
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const LEVEL_COLORS = [
	"var(--color-chart-primary-accent)",
	"var(--color-chart-primary-focus)",
	"var(--color-chart-primary-border)",
	"var(--color-chart-primary-text)",
	"var(--color-chart-primary)",
]

function generateContributions(): ContributionPoint[] {
	const values: ContributionPoint[] = []
	const baseDate = new Date("2026-01-01")

	const highSpots = new Set([
		"3-1",
		"3-2",
		"3-5",
		"4-0",
		"4-3",
		"7-1",
		"7-2",
		"8-3",
		"8-4",
		"8-6",
		"10-2",
		"11-0",
		"11-3",
		"11-5",
		"12-1",
		"12-4",
		"15-2",
		"16-1",
		"16-4",
		"17-3",
		"20-1",
		"20-5",
		"21-2",
		"22-0",
		"22-4",
		"23-3",
		"24-1",
		"24-5",
		"27-0",
		"27-4",
		"28-2",
		"29-1",
		"29-5",
		"30-3",
		"33-2",
		"34-1",
		"34-4",
		"35-0",
		"35-5",
		"38-1",
		"38-4",
		"39-2",
		"39-5",
		"40-3",
		"43-0",
		"43-4",
		"44-2",
		"44-5",
		"45-1",
		"48-2",
		"49-0",
		"49-3",
		"50-1",
		"50-4",
		"51-2",
		"51-5",
	])

	const mediumSpots = new Set([
		"2-2",
		"4-1",
		"4-5",
		"5-3",
		"6-2",
		"9-1",
		"10-5",
		"12-2",
		"13-4",
		"14-1",
		"17-1",
		"18-3",
		"19-2",
		"21-5",
		"25-2",
		"26-4",
		"28-0",
		"31-2",
		"32-4",
		"36-2",
		"37-4",
		"41-1",
		"42-3",
		"46-2",
		"47-4",
		"49-5",
		"51-0",
	])

	const lowSpots = new Set([
		"1-3",
		"2-5",
		"5-1",
		"6-4",
		"8-1",
		"13-2",
		"15-5",
		"18-1",
		"21-0",
		"23-5",
		"26-1",
		"31-5",
		"36-5",
		"41-4",
		"46-5",
		"47-1",
	])

	for (let w = 0; w < WEEKS_TO_SHOW; w++) {
		for (let d = 0; d < 7; d++) {
			const dayOffset = w * 7 + d
			const currentDate = new Date(baseDate)
			currentDate.setDate(baseDate.getDate() + dayOffset)
			const dateStr = currentDate.toISOString().split("T")[0]

			const key = `${w}-${d}`
			let count = 0
			let level: 0 | 1 | 2 | 3 | 4 = 0

			if (highSpots.has(key)) {
				level = (w + d) % 2 === 0 ? 4 : 3
				count = level === 4 ? 18 : 12
			} else if (mediumSpots.has(key)) {
				level = (w + d) % 2 === 0 ? 2 : 1
				count = level === 2 ? 7 : 4
			} else if (lowSpots.has(key)) {
				level = 1
				count = 2
			}

			values.push({
				date: dateStr,
				week: w,
				dayIndex: d,
				count,
				level,
			})
		}
	}

	return values
}

const chartConfig = {
	contributions: {
		label: "Contributions",
		color: "var(--color-chart-primary)",
	},
} satisfies ChartConfig

const CELL_GAP = 4

function ContributionCell(props: {
	cx?: number
	cy?: number
	payload?: ContributionPoint
}) {
	const { cx, cy, payload } = props
	const plotArea = usePlotArea()
	if (cx == null || cy == null) return null

	const width = plotArea
		? Math.max(plotArea.width / WEEKS_TO_SHOW - CELL_GAP, 4)
		: 14
	const height = plotArea
		? Math.max(plotArea.height / DAY_NAMES.length - CELL_GAP, 4)
		: 14
	const rx = 2.5
	const level = payload?.level ?? 0

	return (
		<rect
			x={cx - width / 2}
			y={cy - height / 2}
			width={width}
			height={height}
			rx={rx}
			ry={rx}
			fill={LEVEL_COLORS[level]}
			className={cn(
				"hover:stroke-primary cursor-pointer hover:stroke-[1.5px] hover:opacity-85 focus:outline-none"
			)}
		/>
	)
}

export default function ContributionsCardPreview() {
	const data = React.useMemo(() => generateContributions(), [])
	const totalContributions = React.useMemo(
		() => data.reduce((total, point) => total + point.count, 0),
		[data]
	)
	return (
		<Card className="border-soft w-full max-w-160 flex-col items-start gap-0 rounded-xl border p-0 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-col items-start gap-0.5 px-5 py-4">
				<CardTitle className="text-fg text-base font-semibold">
					Code contributions
				</CardTitle>
				<CardDescription>
					{totalContributions.toLocaleString()} code contributions in the last
					year
				</CardDescription>
				{/* <CardAction className="row-span-1">
					<Button variant="outline" color="neutral" size="sm" className="gap-2">
						Button Label <Box className="size-4" />
					</Button>
				</CardAction> */}
			</CardHeader>
			<Divider />

			<CardContent className="w-full p-5">
				<ChartContainer
					config={chartConfig}
					className="aspect-auto h-40 w-full">
					<ScatterChart margin={{ top: 4, right: 10, bottom: 0, left: 0 }}>
						<XAxis
							type="number"
							dataKey="week"
							domain={[-0.5, WEEKS_TO_SHOW - 0.5]}
							ticks={MONTH_TICKS.filter((tick) => tick < WEEKS_TO_SHOW)}
							tickFormatter={(tick) => MONTH_NAMES[tick] ?? ""}
							interval={0}
							tickLine={false}
							axisLine={false}
							tick={{ fontSize: 11, fill: "var(--color-fg-secondary)" }}
						/>
						<YAxis
							type="number"
							dataKey="dayIndex"
							domain={[-0.5, 6.5]}
							ticks={[0, 1, 2, 3, 4, 5, 6]}
							tickFormatter={(val) => DAY_NAMES[val] ?? ""}
							width={36}
							interval={0}
							tickLine={false}
							axisLine={false}
							tick={{ fontSize: 11, fill: "var(--color-fg-secondary)" }}
							reversed
						/>
						<ChartTooltip
							cursor={false}
							offset={0}
							isAnimationActive={false}
							animationDuration={0}
							allowEscapeViewBox={{ x: true, y: true }}
							content={({ active, payload }) => {
								if (!active || !payload?.length) return null
								const item = payload[0]?.payload as
									| ContributionPoint
									| undefined
								if (!item) return null

								return (
									<div
										className={cn(
											"border-soft bg-bg pointer-events-none flex min-w-36 -translate-y-[calc(100%+8px)] flex-col gap-1.5 rounded-lg border px-3 py-2 shadow-md",
											item.week < 4
												? "translate-x-2"
												: item.week >= WEEKS_TO_SHOW - 4
													? "-translate-x-[calc(100%+8px)]"
													: "-translate-x-1/2"
										)}>
										<span className="text-fg-secondary text-xs font-medium">
											{new Date(item.date).toLocaleDateString("en-US", {
												weekday: "short",
												month: "short",
												day: "numeric",
												year: "numeric",
											})}
										</span>
										<div className="flex items-center gap-2">
											<span
												className="size-2.5 shrink-0 rounded-[3px]"
												style={{ backgroundColor: LEVEL_COLORS[item.level] }}
											/>
											<span className="text-fg text-xs font-medium tabular-nums">
												{item.count > 0
													? `${item.count} contributions`
													: "No contributions"}
											</span>
										</div>
									</div>
								)
							}}
						/>
						<Scatter
							data={data}
							shape={<ContributionCell />}
							isAnimationActive={false}
						/>
					</ScatterChart>
				</ChartContainer>
			</CardContent>
			<Divider />

			<CardFooter className="flex w-full items-center justify-start gap-2 px-5 py-4">
				<span>Less</span>
				<div className="flex items-center gap-1.5">
					{LEVEL_COLORS.map((color, level) => (
						<span
							key={level}
							className="size-2.5 rounded-[2px]"
							style={{ backgroundColor: color }}
						/>
					))}
				</div>
				<span>More</span>
			</CardFooter>
		</Card>
	)
}
