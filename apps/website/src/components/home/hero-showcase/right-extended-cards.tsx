"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Pie, PieChart } from "recharts"
import { cn } from "@/lib/utils"
import { createIconSlot } from "@/registry/icon/icon-library"
import { Badge } from "@/registry/ui/badge"

const ArrowLeftRight = createIconSlot("repeat")
const Info = createIconSlot("info")
const PiggyBank = createIconSlot("pie-chart")
const Sparkle = createIconSlot("sparkles")
const Star = createIconSlot("star")
const Upload = createIconSlot("upload")
import { Button } from "@/registry/ui/button"
import { Card } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import {
	Empty,
	EmptyAction,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/registry/ui/empty"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"

const CONVERSION_BARS = 22
const CONVERSION_FILLED = 8

const RECOMMENDED_ACTIONS = [
	"Review deliveries",
	"Fix SLA",
	"Assign replies",
] as const

export function ConversionIntegrityCard() {
	const [filledCount, setFilledCount] = React.useState(CONVERSION_FILLED)
	const [selectedAction, setSelectedAction] = React.useState<string | null>(
		null
	)

	const closeRate = (0.8 + (filledCount / CONVERSION_BARS) * 1.7).toFixed(1)

	return (
		<Card className="border-soft w-full shrink-0 gap-0 overflow-hidden p-0 shadow-none">
			<div className="bg-fill1 border-soft flex items-center gap-2 border-b px-4 py-3">
				<ArrowLeftRight className="text-fg-secondary size-3.5 shrink-0" />
				<span className="text-fg-secondary text-xs font-medium">
					Conversion Integrity
				</span>
			</div>

			<div className="space-y-3.5 p-4">
				<div className="flex items-center justify-between text-xs">
					<div className="flex items-center gap-1.5">
						<span className="text-fg-secondary">Start</span>
						<Badge
							variant="outline"
							color="neutral"
							size="sm"
							className="bg-fill1 border-soft text-fg tabular-nums">
							0.8%
						</Badge>
					</div>
					<div className="flex items-center gap-1.5">
						<span className="text-fg-secondary">Target</span>
						<Badge
							variant="outline"
							color="neutral"
							size="sm"
							className="bg-fill1 border-soft text-fg tabular-nums">
							2.5%
						</Badge>
					</div>
				</div>

				<div
					role="slider"
					aria-label="Conversion close rate"
					aria-valuemin={1}
					aria-valuemax={CONVERSION_BARS}
					aria-valuenow={filledCount}
					className="flex h-8 w-full items-stretch gap-1">
					{Array.from({ length: CONVERSION_BARS }).map((_, idx) => (
						<button
							key={idx}
							type="button"
							aria-label={`Set close rate segment ${idx + 1}`}
							onClick={() => setFilledCount(idx + 1)}
							style={{ transitionDelay: `${(idx % 5) * 14}ms` }}
							className={cn(
								"flex-1 cursor-pointer rounded-[3px] transition-all duration-200 hover:scale-y-110 active:scale-y-95",
								idx < filledCount ? "bg-chart-primary" : "bg-fill3"
							)}
						/>
					))}
				</div>

				<p className="text-fg text-xs font-semibold tabular-nums">
					<AnimatePresence mode="wait" initial={false}>
						<motion.span
							key={closeRate}
							initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
							animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
							exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
							transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
							className="inline-block">
							{closeRate}%
						</motion.span>
					</AnimatePresence>{" "}
					Close rate
				</p>

				<Divider />

				<div className="space-y-2.5">
					<div className="text-fg-secondary flex items-center gap-1.5 text-xs">
						<Info className="size-3.5 shrink-0" />
						<span>Recommended action</span>
					</div>
					<div className="flex flex-wrap items-center gap-1.5">
						{RECOMMENDED_ACTIONS.map((action) => {
							const active = selectedAction === action
							return (
								<motion.div key={action} whileTap={{ scale: 0.95 }}>
									<Button
										variant="soft"
										color={active ? "primary" : "neutral"}
										size="xs"
										onClick={() =>
											setSelectedAction((prev) =>
												prev === action ? null : action
											)
										}
										className="h-6 px-2 text-[11px] font-normal transition-colors duration-200">
										{action}
									</Button>
								</motion.div>
							)
						})}
					</div>
				</div>
			</div>
		</Card>
	)
}

export function DragDropUploadCard() {
	return (
		<Card className="border-border flex flex-1 flex-col items-center justify-center gap-3 border-dashed p-5 text-center shadow-none">
			<span className="border-soft bg-fill1 text-fg-secondary flex size-9 items-center justify-center rounded-lg border">
				<Upload className="size-4" />
			</span>
			<div className="space-y-0.5">
				<p className="text-fg text-sm font-medium">Drag and drop files here</p>
				<p className="text-fg-tertiary text-xs">
					PDF, PNG or DOCX (max. 10 MB)
				</p>
			</div>
			<Button variant="strong" color="primary" size="xs" className="px-3">
				Browse Files
			</Button>
		</Card>
	)
}

type SpendingSlice = {
	key: string
	label: string
	amount: number
	fill: string
}

const SPENDING_DATA: SpendingSlice[] = [
	{
		key: "streaming",
		label: "Streaming Services",
		amount: 3420,
		fill: "var(--color-chart-primary)",
	},
	{
		key: "food",
		label: "Food and Drinks",
		amount: 2480,
		fill: "var(--color-chart-primary-hover)",
	},
	{
		key: "fitness",
		label: "Fitness Classes",
		amount: 1120,
		fill: "var(--color-chart-primary-border)",
	},
	{
		key: "pets",
		label: "Pet Supplies",
		amount: 1640,
		fill: "var(--color-chart-primary-focus)",
	},
	{
		key: "gaming",
		label: "Online Gaming",
		amount: 959.8,
		fill: "var(--color-chart-primary-accent)",
	},
]

const SPENDING_CHART_CONFIG = {
	streaming: {
		label: "Streaming Services",
		color: "var(--color-chart-primary)",
	},
	food: {
		label: "Food and Drinks",
		color: "var(--color-chart-primary-hover)",
	},
	fitness: {
		label: "Fitness Classes",
		color: "var(--color-chart-primary-border)",
	},
	pets: {
		label: "Pet Supplies",
		color: "var(--color-chart-primary-focus)",
	},
	gaming: {
		label: "Online Gaming",
		color: "var(--color-chart-primary-accent)",
	},
} satisfies ChartConfig

const SPENDING_SUMMARY = [
	{ label: "Avg. Daily", value: "$108" },
	{ label: "Avg. Weekly", value: "$740" },
	{ label: "Avg. Monthly", value: "$3,207" },
] as const

function SpendingTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{ payload?: SpendingSlice }>
}) {
	if (!active || !payload?.length) return null
	const slice = payload[0]?.payload
	if (!slice) return null

	return (
		<div className="border-soft bg-elevation-level2 flex items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-sm">
			<span
				className="size-2 shrink-0 rounded-full"
				style={{ backgroundColor: slice.fill }}
			/>
			<span className="text-fg-secondary whitespace-nowrap">{slice.label}</span>
			<span className="text-fg font-semibold tabular-nums">
				${slice.amount.toLocaleString()}
			</span>
		</div>
	)
}

export function SpendingBreakdownCard() {
	const [range, setRange] = React.useState("3m")

	return (
		<Card className="border-soft flex h-[440px] min-w-0 flex-1 flex-col justify-between gap-4 p-5 shadow-none">
			<div className="flex items-center justify-between gap-3">
				<div className="flex items-center gap-2.5">
					<span className="bg-fill2 text-fg-secondary flex size-8 shrink-0 items-center justify-center rounded-lg">
						<PiggyBank className="size-4" />
					</span>
					<span className="text-fg text-sm font-semibold">
						Spending Breakdown
					</span>
				</div>

				<Select value={range} onValueChange={setRange}>
					<SelectTrigger
						size="xs"
						aria-label="Spending timeframe"
						className="bg-elevation-level2 h-7 w-auto gap-1 px-2.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="1m">1 Month</SelectItem>
						<SelectItem value="3m">3 Months</SelectItem>
						<SelectItem value="12m">12 Months</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<div className="border-soft border-t border-dashed" />

			<div className="flex items-center justify-between gap-4 py-1">
				<div className="relative size-[184px] shrink-0">
					<ChartContainer
						config={SPENDING_CHART_CONFIG}
						initialDimension={{ width: 184, height: 184 }}
						className="aspect-square size-full">
						<PieChart>
							<ChartTooltip cursor={false} content={<SpendingTooltip />} />
							<Pie
								data={SPENDING_DATA}
								dataKey="amount"
								nameKey="label"
								isAnimationActive={false}
								startAngle={90}
								endAngle={-270}
								innerRadius={62}
								outerRadius={86}
								paddingAngle={2}
								cornerRadius={4}
								stroke="none"
							/>
						</PieChart>
					</ChartContainer>

					<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
						<p className="text-fg text-lg leading-6 font-semibold tabular-nums">
							$9,619.80
						</p>
						<p className="text-fg-tertiary mt-0.5 text-[11px]">
							Total Expenses
						</p>
					</div>
				</div>

				<div className="flex flex-1 flex-col gap-3">
					{SPENDING_DATA.map((item) => (
						<div key={item.key} className="flex items-center gap-2 text-xs">
							<Sparkle
								className="size-3 shrink-0"
								style={{ color: item.fill, fill: item.fill }}
							/>
							<span className="text-fg-secondary truncate">{item.label}</span>
						</div>
					))}
				</div>
			</div>

			<div className="border-soft divide-soft grid grid-cols-3 divide-x rounded-xl border py-3 text-center">
				{SPENDING_SUMMARY.map((item) => (
					<div key={item.label} className="px-2">
						<p className="text-fg-secondary text-xs">{item.label}</p>
						<p className="text-fg mt-1 text-base font-semibold tabular-nums">
							{item.value}
						</p>
					</div>
				))}
			</div>
		</Card>
	)
}

export function NoReviewsEmptyCard() {
	return (
		<Card className="border-soft flex w-full flex-1 items-center justify-center gap-0 p-0 shadow-none">
			<Empty className="gap-4 p-4 md:p-6">
				<EmptyMedia>
					<div className="relative flex flex-col items-center">
						<div className="border-soft bg-fill1 h-2.5 w-24 rounded-t-md border border-b-0" />
						<div className="border-border bg-elevation-level1 w-28 space-y-2 rounded-lg border p-2.5 shadow-xs">
							<div className="flex items-center gap-2">
								<span className="bg-fill2 size-4 shrink-0 rounded-full" />
								<div className="flex-1 space-y-1">
									<span className="bg-fill2 block h-1.5 w-full rounded-full" />
									<span className="bg-fill2 block h-1.5 w-2/3 rounded-full" />
								</div>
							</div>
							<div className="flex items-center gap-1">
								{[0, 1, 2, 3, 4].map((idx) => (
									<Star
										key={idx}
										className={cn(
											"size-3",
											idx < 3
												? "fill-fg-tertiary text-fg-tertiary"
												: "fill-fill3 text-fill3"
										)}
									/>
								))}
							</div>
						</div>
					</div>
				</EmptyMedia>

				<EmptyHeader className="gap-1">
					<EmptyTitle className="text-fg text-sm font-semibold">
						No Reviews
					</EmptyTitle>
					<EmptyDescription className="text-fg-secondary text-xs">
						No reviews yet. Be the first to leave one.
					</EmptyDescription>
				</EmptyHeader>

				<EmptyAction>
					<Button variant="strong" color="primary" size="sm">
						Write Review
					</Button>
				</EmptyAction>
			</Empty>
		</Card>
	)
}
