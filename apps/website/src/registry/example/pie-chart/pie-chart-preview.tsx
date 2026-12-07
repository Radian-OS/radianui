"use client"

import { ArrowRight } from "lucide-react"
import { Pie, PieChart } from "recharts"
import { Button } from "@/registry/ui/button"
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
import { Divider } from "@/registry/ui/divider"

type ReasonSlice = {
	key: string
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
		key: "budget",
		reason: "Budget constraints",
		share: 28,
		fill: "var(--color-budget)",
	},
	{
		key: "competitor",
		reason: "Competitor",
		share: 10,
		fill: "var(--color-competitor)",
	},
	{
		key: "features",
		reason: "Missing Features",
		share: 16,
		fill: "var(--color-features)",
	},
	{
		key: "other",
		reason: "Other",
		share: 12,
		fill: "var(--color-other)",
	},
]

const chartConfig = {
	share: {
		label: "Share",
	},
	timing: {
		label: "Bad Timing",
		color: "var(--color-primary)",
	},
	budget: {
		label: "Budget constraints",
		color: "var(--color-primary-hover)",
	},
	competitor: {
		label: "Competitor",
		color: "var(--color-primary-border)",
	},
	features: {
		label: "Missing Features",
		color: "var(--color-primary-focus)",
	},
	other: {
		label: "Other",
		color: "var(--color-primary-accent)",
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

export default function PieChartPreview() {
	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-100 shrink-0 flex-col items-center gap-6 rounded-xl border shadow-none">
			<CardHeader className="flex w-full flex-col items-start gap-1">
				<CardTitle className="text-fg text-base font-semibold">
					Closed-lost opportunity share
				</CardTitle>
				<CardDescription className="text-fg-secondary text-sm">
					Share of closed-lost sales opportunities by primary reason.
				</CardDescription>
			</CardHeader>

			<CardContent className="flex w-full items-center justify-center">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 176, height: 176 }}
					className="aspect-square size-44 shrink-0">
					<PieChart>
						<ChartTooltip
							defaultIndex={0}
							cursor={false}
							content={<ReasonTooltip />}
						/>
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

			<Divider className="border-soft h-0 border-t border-dashed bg-transparent" />

			<CardFooter className="w-full">
				<Button variant="soft" color="primary" className="w-full">
					View Full Report
					<ArrowRight />
				</Button>
			</CardFooter>
		</Card>
	)
}
