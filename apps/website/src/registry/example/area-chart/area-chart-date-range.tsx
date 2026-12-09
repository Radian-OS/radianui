"use client"

import * as React from "react"
import { format, isAfter, isBefore, startOfDay, subDays } from "date-fns"
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Button } from "@/registry/ui/button"
import { Calendar } from "@/registry/ui/calendar"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuDivider,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"

type PresetKey = "7d" | "14d" | "30d" | "90d" | "custom"

const PRESETS: Array<{
	value: Exclude<PresetKey, "custom">
	label: string
	days: number
}> = [
	{ value: "7d", label: "Last 7 days", days: 7 },
	{ value: "14d", label: "Last 14 days", days: 14 },
	{ value: "30d", label: "Last 30 days", days: 30 },
	{ value: "90d", label: "Last 90 days", days: 90 },
]

// Fixed end date avoids SSR/client hydration drift across timezones
const END_DATE = new Date(2026, 5, 30)
const START_DATE = subDays(END_DATE, 89)

const dailyData = Array.from({ length: 90 }, (_, index) => {
	const date = subDays(END_DATE, 89 - index)
	const wave =
		58 +
		Math.sin(index * 0.28) * 14 +
		Math.cos(index * 0.11) * 9 +
		((index * 7) % 9) * 0.8
	return {
		date,
		label: format(date, "MMM d"),
		fullDate: format(date, "MMM d, yyyy"),
		revenue: Number(wave.toFixed(1)),
	}
})

const chartConfig = {
	revenue: {
		label: "Daily revenue",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

function formatTotal(totalInK: number) {
	if (totalInK >= 1000) {
		return `$${(totalInK / 1000).toFixed(2)}M`
	}
	return `$${totalInK.toFixed(1)}k`
}

function RevenueTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: (typeof dailyData)[number]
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
		<div className="border-soft bg-bg flex min-w-44 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.fullDate}
			</span>
			<div className="flex flex-col gap-1">
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-2">
						<span
							className="size-2.5 shrink-0 rounded-[3px]"
							style={{ backgroundColor: "var(--color-revenue)" }}
						/>
						<span className="text-fg-secondary text-xs font-medium">
							{chartConfig.revenue.label}
						</span>
					</div>
					<span className="text-fg text-xs font-medium tabular-nums">
						${point.revenue}k
					</span>
				</div>
			</div>
		</div>
	)
}

export default function AreaChartDateRange() {
	const [menuOpen, setMenuOpen] = React.useState(false)
	const [preset, setPreset] = React.useState<PresetKey>("30d")
	const [appliedRange, setAppliedRange] = React.useState<DateRange>({
		from: subDays(END_DATE, 29),
		to: END_DATE,
	})
	const [draftRange, setDraftRange] = React.useState<DateRange | undefined>(
		appliedRange
	)

	const data = React.useMemo(() => {
		if (preset !== "custom") {
			const match = PRESETS.find((item) => item.value === preset)
			return dailyData.slice(-(match?.days ?? 30))
		}
		if (!appliedRange.from) return dailyData.slice(-30)

		const fromDay = startOfDay(appliedRange.from)
		const toDay = startOfDay(appliedRange.to ?? appliedRange.from)
		const filtered = dailyData.filter(
			(item) => !isBefore(item.date, fromDay) && !isAfter(item.date, toDay)
		)
		return filtered.length ? filtered : dailyData.slice(-7)
	}, [preset, appliedRange])

	const total = React.useMemo(
		() => formatTotal(data.reduce((sum, item) => sum + item.revenue, 0)),
		[data]
	)

	const triggerLabel = React.useMemo(() => {
		if (preset === "custom" && appliedRange.from) {
			return appliedRange.to
				? `${format(appliedRange.from, "MMM d")} – ${format(appliedRange.to, "MMM d")}`
				: format(appliedRange.from, "MMM d, yyyy")
		}
		return (
			PRESETS.find((item) => item.value === preset)?.label ?? "Last 30 days"
		)
	}, [preset, appliedRange])

	const handlePresetChange = (value: string) => {
		const nextPreset = value as Exclude<PresetKey, "custom">
		const match = PRESETS.find((item) => item.value === nextPreset)
		setPreset(nextPreset)
		if (match) {
			const range = {
				from: subDays(END_DATE, match.days - 1),
				to: END_DATE,
			}
			setAppliedRange(range)
			setDraftRange(range)
		}
	}

	const handleApplyCustom = () => {
		if (!draftRange?.from) return
		setAppliedRange({
			from: draftRange.from,
			to: draftRange.to ?? draftRange.from,
		})
		setPreset("custom")
		setMenuOpen(false)
	}

	return (
		<Card className="border-soft flex h-80 w-full max-w-135 shrink-0 flex-col items-start gap-4 rounded-xl border p-5 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 p-0">
				<div className="flex flex-col gap-1">
					<span className="text-fg-secondary text-sm font-medium">Revenue</span>
					<span className="heading-5 tabular-nums">{total}</span>
				</div>

				<DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
					<DropdownMenuTrigger asChild>
						<Button
							type="button"
							variant="outline"
							color="neutral"
							size="sm"
							className="gap-1.5 text-xs font-medium">
							<CalendarIcon className="text-fg-secondary size-3.5" />
							<span>{triggerLabel}</span>
							<ChevronDown className="text-fg-secondary size-3.5" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" className="w-44">
						<DropdownMenuRadioGroup
							value={preset}
							onValueChange={handlePresetChange}>
							{PRESETS.map((item) => (
								<DropdownMenuRadioItem key={item.value} value={item.value}>
									{item.label}
								</DropdownMenuRadioItem>
							))}
						</DropdownMenuRadioGroup>
						<DropdownMenuDivider />
						<DropdownMenuSub>
							<DropdownMenuSubTrigger>
								<CalendarIcon className="size-3.5" />
								Custom
							</DropdownMenuSubTrigger>
							<DropdownMenuSubContent
								className="w-auto p-0"
								onKeyDown={(e) => e.stopPropagation()}>
								<Calendar
									className="border-0"
									mode="range"
									defaultMonth={draftRange?.from ?? END_DATE}
									selected={draftRange}
									onSelect={setDraftRange}
									disabled={{ before: START_DATE, after: END_DATE }}
								/>
								<div className="border-border flex items-center justify-end gap-1.5 border-t p-2.5">
									<Button
										type="button"
										size="xs"
										color="neutral"
										variant="outline"
										onClick={() => {
											setDraftRange(appliedRange)
											setMenuOpen(false)
										}}>
										Cancel
									</Button>
									<Button
										type="button"
										size="xs"
										disabled={!draftRange?.from}
										onClick={handleApplyCustom}>
										Apply
									</Button>
								</div>
							</DropdownMenuSubContent>
						</DropdownMenuSub>
					</DropdownMenuContent>
				</DropdownMenu>
			</CardHeader>

			<CardContent className="min-h-0 w-full flex-1 p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 500, height: 210 }}
					className="aspect-auto h-full w-full">
					<AreaChart
						accessibilityLayer
						data={data}
						margin={{
							top: 8,
							right: 14,
							left: 4,
							bottom: 0,
						}}>
						<defs>
							<linearGradient
								id="fillRevenueDateRange"
								x1="0"
								y1="0"
								x2="0"
								y2="1">
								<stop
									offset="0%"
									stopColor="var(--color-revenue)"
									stopOpacity={0.22}
								/>
								<stop
									offset="100%"
									stopColor="var(--color-revenue)"
									stopOpacity={0.04}
								/>
							</linearGradient>
						</defs>
						<CartesianGrid
							vertical={false}
							stroke="var(--color-soft)"
							strokeDasharray="4 4"
						/>
						<XAxis
							dataKey="label"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							minTickGap={28}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<YAxis
							domain={[0, 100]}
							ticks={[0, 25, 50, 75, 100]}
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							width="auto"
							tickFormatter={(value) => `$${value}k`}
							tick={{ fill: "var(--color-fg-tertiary)" }}
						/>
						<ChartTooltip
							cursor={{
								stroke: "var(--color-fg-tertiary)",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							content={<RevenueTooltip />}
						/>
						<Area
							dataKey="revenue"
							type="natural"
							fill="url(#fillRevenueDateRange)"
							stroke="var(--color-revenue)"
							strokeWidth={1.5}
							activeDot={{
								r: 4,
								fill: "var(--color-bg)",
								stroke: "var(--color-revenue)",
								strokeWidth: 2,
							}}
						/>
					</AreaChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
