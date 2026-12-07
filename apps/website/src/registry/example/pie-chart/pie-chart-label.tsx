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
	key: string
	reason: string
	deals: number
	share: number
	fill: string
}

const chartData: ReasonSlice[] = [
	{
		key: "timing",
		reason: "Bad Timing",
		deals: 275,
		share: 52,
		fill: "var(--color-timing)",
	},
	{
		key: "competitor",
		reason: "Went with Competitor",
		deals: 180,
		share: 34,
		fill: "var(--color-competitor)",
	},
	{
		key: "decision",
		reason: "No Decision",
		deals: 75,
		share: 14,
		fill: "var(--color-decision)",
	},
]

const chartConfig = {
	deals: {
		label: "Lost opportunities",
	},
	timing: {
		label: "Bad Timing",
		color: "var(--color-primary)",
	},
	competitor: {
		label: "Went with Competitor",
		color: "var(--color-primary-hover)",
	},
	decision: {
		label: "No Decision",
		color: "var(--color-primary-border)",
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

export default function PieChartLabel() {
	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-100 shrink-0 flex-col items-center gap-6 rounded-xl border p-5 shadow-none">
			<CardHeader className="flex w-full flex-col items-start gap-1 p-0">
				<CardTitle className="text-fg text-base font-semibold">
					Closed-lost opportunities by reason
				</CardTitle>
				<CardDescription className="text-fg-secondary text-sm">
					530 sales opportunities marked closed-lost, grouped by primary reason.
				</CardDescription>
			</CardHeader>

			<CardContent className="flex w-full items-center justify-center p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 360, height: 210 }}
					className="aspect-auto h-52 w-full">
					<PieChart>
						<ChartTooltip
							defaultIndex={0}
							cursor={false}
							content={<ReasonTooltip />}
						/>
						<Pie
							data={chartData}
							dataKey="deals"
							nameKey="reason"
							startAngle={90}
							endAngle={-270}
							outerRadius={70}
							stroke="none"
							label
						/>
					</PieChart>
				</ChartContainer>
			</CardContent>

			<CardFooter className="flex w-full flex-wrap items-center justify-center gap-4 p-0">
				{chartData.map((item) => (
					<div key={item.key} className="flex items-center gap-1.5">
						<span
							className="size-2.5 shrink-0 rounded-[3px]"
							style={{ backgroundColor: item.fill }}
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
