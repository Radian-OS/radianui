"use client"

import { Pie, PieChart } from "recharts"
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

type ReasonSlice = {
	key: Exclude<keyof typeof chartConfig, "share">
	reason: string
	share: number
	fill: string
}

const chartData: ReasonSlice[] = [
	{
		key: "timing",
		reason: "Bad Timing",
		share: 34,
		fill: "var(--color-timing)",
	},
	{
		key: "competitor",
		reason: "Went with Competitor",
		share: 28,
		fill: "var(--color-competitor)",
	},
	{
		key: "decision",
		reason: "No Decision",
		share: 10,
		fill: "var(--color-decision)",
	},
	{
		key: "features",
		reason: "Missing Features",
		share: 16,
		fill: "var(--color-features)",
	},
	{
		key: "budget",
		reason: "Budget Constraints",
		share: 12,
		fill: "var(--color-budget)",
	},
]

const chartConfig = {
	share: {
		label: "Share",
	},
	timing: {
		label: "Bad Timing",
		color: "var(--color-chart-primary)",
	},
	competitor: {
		label: "Went with Competitor",
		color: "var(--color-chart-primary-hover)",
	},
	decision: {
		label: "No Decision",
		color: "var(--color-chart-primary-border)",
	},
	features: {
		label: "Missing Features",
		color: "var(--color-chart-primary-focus)",
	},
	budget: {
		label: "Budget Constraints",
		color: "var(--color-chart-primary-accent)",
	},
} satisfies ChartConfig

function ReasonTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: ReasonSlice
	}>
}) {
	if (!active || !payload?.length) {
		return null
	}

	const slice = payload[0]?.payload
	if (!slice) {
		return null
	}

	return (
		<div className="border-soft bg-bg flex items-center gap-3 rounded-lg border px-2.5 py-1.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<div className="flex items-center gap-1.5">
				<span
					className="size-2.5 shrink-0 rounded-[3px]"
					style={{ backgroundColor: slice.fill }}
				/>
				<span className="text-fg-secondary text-xs font-medium whitespace-nowrap">
					{slice.reason}
				</span>
			</div>
			<span className="text-fg text-xs font-medium whitespace-nowrap tabular-nums">
				{slice.share}%
			</span>
		</div>
	)
}

export default function PieChartLegend() {
	return (
		<Card className="border-soft flex w-full max-w-100 shrink-0 flex-col items-center gap-0 rounded-xl border p-0 shadow-none">
			<CardHeader className="flex w-full flex-col items-start gap-1 px-5 py-4">
				<CardTitle className="text-fg text-base font-semibold">
					Closed-lost opportunity share
				</CardTitle>
				<CardDescription className="text-fg-secondary text-sm">
					Share of closed-lost sales opportunities by primary reason.
				</CardDescription>
			</CardHeader>

			<CardContent className="flex w-full items-center justify-center p-5">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 176, height: 176 }}
					className="aspect-square size-44 shrink-0">
					<PieChart>
						<ChartTooltip cursor={false} content={<ReasonTooltip />} />
						<Pie
							data={chartData}
							dataKey="share"
							nameKey="reason"
							startAngle={90}
							endAngle={-270}
							stroke="none"
						/>
					</PieChart>
				</ChartContainer>
			</CardContent>

			<CardFooter className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 py-4">
				{chartData.map((item) => (
					<div key={item.key} className="flex items-center gap-1.5">
						<span
							className="size-2.5 shrink-0 rounded-[3px]"
							style={{ backgroundColor: chartConfig[item.key].color }}
						/>
						<span className="text-fg-secondary text-xs font-medium">
							{item.reason}
						</span>
					</div>
				))}
			</CardFooter>
		</Card>
	)
}
