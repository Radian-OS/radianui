"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { Label, Pie, PieChart } from "recharts"
import { Button } from "@/registry/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

type RangeKey = "Day" | "Week" | "Month"

type CompanyKey = "acme" | "market" | "radian" | "mark"

type DealSlice = {
	key: CompanyKey
	company: string
	amount: number
	share: number
	fill: string
}

const chartConfig = {
	amount: {
		label: "Closed deal value",
	},
	acme: {
		label: "Acme Capital",
		color: "var(--color-primary)",
	},
	market: {
		label: "Northstar Markets",
		color: "var(--color-primary-hover)",
	},
	radian: {
		label: "Radian Corp",
		color: "var(--color-primary-border)",
	},
	mark: {
		label: "Meridian Group",
		color: "var(--color-primary-accent)",
	},
} satisfies ChartConfig

const rangeData: Record<RangeKey, DealSlice[]> = {
	Day: [
		{
			key: "acme",
			company: "Acme Capital",
			amount: 4.2,
			share: 36,
			fill: "var(--color-acme)",
		},
		{
			key: "market",
			company: "Northstar Markets",
			amount: 3.4,
			share: 29,
			fill: "var(--color-market)",
		},
		{
			key: "radian",
			company: "Radian Corp",
			amount: 2.1,
			share: 18,
			fill: "var(--color-radian)",
		},
		{
			key: "mark",
			company: "Meridian Group",
			amount: 2.0,
			share: 17,
			fill: "var(--color-mark)",
		},
	],
	Week: [
		{
			key: "acme",
			company: "Acme Capital",
			amount: 16.4,
			share: 38,
			fill: "var(--color-acme)",
		},
		{
			key: "market",
			company: "Northstar Markets",
			amount: 12.1,
			share: 28,
			fill: "var(--color-market)",
		},
		{
			key: "radian",
			company: "Radian Corp",
			amount: 8.6,
			share: 20,
			fill: "var(--color-radian)",
		},
		{
			key: "mark",
			company: "Meridian Group",
			amount: 6,
			share: 14,
			fill: "var(--color-mark)",
		},
	],
	Month: [
		{
			key: "acme",
			company: "Acme Capital",
			amount: 58.2,
			share: 35,
			fill: "var(--color-acme)",
		},
		{
			key: "market",
			company: "Northstar Markets",
			amount: 49.8,
			share: 30,
			fill: "var(--color-market)",
		},
		{
			key: "radian",
			company: "Radian Corp",
			amount: 34.9,
			share: 21,
			fill: "var(--color-radian)",
		},
		{
			key: "mark",
			company: "Meridian Group",
			amount: 23.3,
			share: 14,
			fill: "var(--color-mark)",
		},
	],
}

function DealTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: DealSlice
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
					{slice.company}
				</span>
			</div>
			<span className="text-fg text-xs font-medium whitespace-nowrap tabular-nums">
				${slice.amount.toFixed(1)}M
			</span>
		</div>
	)
}

export default function DonutChartPreview() {
	const [range, setRange] = React.useState<RangeKey>("Day")
	const data = rangeData[range]
	const totalDealValue = React.useMemo(
		() => data.reduce((acc, item) => acc + item.amount, 0),
		[data]
	)

	return (
		<Card className="border-soft bg-fill1 flex w-full max-w-120 shrink-0 flex-col items-start gap-5 rounded-xl border shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-center justify-between gap-4">
				<span className="text-fg text-base font-semibold">
					Closed deal value by company
				</span>

				<Tabs
					value={range}
					onValueChange={(value) => setRange(value as RangeKey)}>
					<TabsList className="data-[orientation=horizontal]:h-8">
						{(["Day", "Week", "Month"] as const).map((item) => (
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

			<Divider className="border-soft h-0 border-t border-dashed bg-transparent" />

			<CardContent className="flex w-full flex-col items-center gap-6 sm:flex-row">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 160, height: 160 }}
					className="aspect-square size-40 shrink-0">
					<PieChart>
						<ChartTooltip
							defaultIndex={0}
							cursor={false}
							content={<DealTooltip />}
						/>
						<Pie
							data={data}
							dataKey="amount"
							nameKey="company"
							startAngle={90}
							endAngle={-270}
							innerRadius={54}
							outerRadius={74}
							paddingAngle={3}
							cornerRadius={6}
							stroke="none">
							<Label
								content={({ viewBox }) => {
									if (viewBox && "cx" in viewBox && "cy" in viewBox) {
										return (
											<text
												x={viewBox.cx}
												y={viewBox.cy}
												textAnchor="middle"
												dominantBaseline="middle">
												<tspan
													x={viewBox.cx}
													y={(viewBox.cy || 0) - 4}
													className="fill-fg text-lg font-semibold tabular-nums">
													${totalDealValue.toFixed(1)}M
												</tspan>
												<tspan
													x={viewBox.cx}
													y={(viewBox.cy || 0) + 14}
													className="fill-fg-tertiary text-[11px]">
													Closed deal value
												</tspan>
											</text>
										)
									}
									return null
								}}
							/>
						</Pie>
					</PieChart>
				</ChartContainer>

				<div className="flex w-full min-w-0 flex-1 flex-col">
					{data.map((item, index) => (
						<React.Fragment key={item.key}>
							{index > 0 && (
								<Divider className="border-soft h-0 border-t border-dashed bg-transparent" />
							)}
							<div className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
								<div className="flex min-w-0 items-center gap-2.5">
									<span
										className="size-2.5 shrink-0 rounded-[3px]"
										style={{ backgroundColor: item.fill }}
									/>
									<span className="text-fg-secondary truncate text-sm font-medium">
										{item.company}
									</span>
								</div>
								<div className="flex shrink-0 items-center gap-3">
									<span className="text-fg text-sm font-medium tabular-nums">
										${item.amount.toFixed(1)}M
									</span>
									<span className="text-fg-tertiary w-8 text-right text-sm tabular-nums">
										{item.share}%
									</span>
								</div>
							</div>
						</React.Fragment>
					))}
				</div>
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
