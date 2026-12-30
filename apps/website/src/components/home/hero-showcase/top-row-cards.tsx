"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { cn } from "@/lib/utils"
import { IconSlot, createIconSlot } from "@/registry/icon/icon-library"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"

const ArrowRight = createIconSlot("arrow-right")
const ArrowUpRight = createIconSlot("arrow-up-right")
const Bell = createIconSlot("bell")
const CalendarIcon = createIconSlot("calendar")
const ChevronRight = createIconSlot("right")
const Filter = createIconSlot("settings-2")
const Lock = createIconSlot("lock")
const MapPin = createIconSlot("pin")
const MoreHorizontal = createIconSlot("threeDot")
const Plus = createIconSlot("plus")
const RotateCw = createIconSlot("repeat")
const Video = createIconSlot("monitor")
const X = createIconSlot("cross")
import { Badge } from "@/registry/ui/badge"
import { Button, CompactButton } from "@/registry/ui/button"
import { Card } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"
import { Input } from "@/registry/ui/input"
import { Label } from "@/registry/ui/label"
import { Progress } from "@/registry/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group"
import { Slider, SliderThumb } from "@/registry/ui/slider"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

function NonModalSelect({
	value,
	onValueChange,
	options,
	ariaLabel,
	size = "md",
	className,
}: {
	value: string
	onValueChange: (value: string) => void
	options: readonly { value: string; label: string }[]
	ariaLabel: string
	size?: "sm" | "md"
	className?: string
}) {
	const currentLabel =
		options.find((opt) => opt.value === value)?.label ?? value

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={ariaLabel}
				className={cn(
					"border-border text-fg focus-visible:border-fg-tertiary focus-visible:ring-fg-tertiary/30 flex w-full cursor-pointer items-center gap-1 border text-left shadow-xs shadow-black/5 transition-colors outline-none focus-visible:ring-3 [&>span]:line-clamp-1",
					size === "sm" ? "cn-select-trigger-sm" : "cn-select-trigger-md",
					className
				)}>
				<span className="min-w-0 truncate">{currentLabel}</span>
				<IconSlot
					slot="down"
					data-slot="select-icon"
					className="-me-0.5 ml-auto size-4 shrink-0 opacity-60"
				/>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="min-w-[max(8rem,var(--radix-dropdown-menu-trigger-width))]">
				<DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
					{options.map((opt) => (
						<DropdownMenuRadioItem
							key={opt.value}
							value={opt.value}
							className="relative">
							{opt.label}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

const SCREEN_TIME_BARS = [
	{ day: "Sun", primary: 20, secondary: 10, tertiary: 10 },
	{ day: "Mon", primary: 40, secondary: 20, tertiary: 20 },
	{ day: "Tue", primary: 0, secondary: 10, tertiary: 10 },
	{ day: "Wed", primary: 20, secondary: 20, tertiary: 20 },
	{ day: "Thu", primary: 40, secondary: 30, tertiary: 20 },
	{ day: "Fri", primary: 20, secondary: 20, tertiary: 20 },
	{ day: "Sat", primary: 10, secondary: 10, tertiary: 10 },
] as const

const SCREEN_TIME_Y_TICKS = [
	{ label: "4 h", top: "0%" },
	{ label: "3 h", top: "25%" },
	{ label: "2 h", top: "50%" },
	{ label: "1 h", top: "75%" },
	{ label: "0", top: "100%" },
] as const

const SCREEN_TIME_APPS = [
	{ name: "Instagram", duration: "1h 2m", swatch: "bg-chart-primary" },
	{ name: "Youtube", duration: "45m", swatch: "bg-chart-primary-border" },
	{ name: "X", duration: "12m", swatch: "bg-chart-primary-focus" },
] as const

const PRICE_PRESETS = [
	{
		id: "under-5000",
		label: "Under $5000",
		range: [0, 5000] as [number, number],
	},
	{
		id: "5000-10000",
		label: "$5,000 - $10,000",
		range: [5000, 10000] as [number, number],
	},
	{
		id: "10000-15000",
		label: "$10,000 - $15,000",
		range: [10000, 15000] as [number, number],
	},
	{
		id: "15000-20000",
		label: "$15,000 - $20,000",
		range: [15000, 20000] as [number, number],
	},
] as const

const LIVE_USER_BARS = [
	72, 54, 78, 28, 92, 74, 74, 52, 32, 92, 68, 60, 62, 76, 92, 72, 42, 54, 74,
	24, 86, 72, 34, 68, 40, 74, 72, 16, 36, 76,
]

const LIVE_USER_CITIES = [
	{ city: "United States", count: 1230, percent: 72 },
	{ city: "Australia", count: 680, percent: 36 },
	{ city: "Germany", count: 223, percent: 18 },
] as const

const SPRINT_ATTENDEES = [
	{
		name: "Maya Lin",
		initials: "ML",
		bg: "bg-rose-focus",
		src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png",
	},
	{
		name: "Noah Patel",
		initials: "NP",
		bg: "bg-emerald-focus",
		src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png",
	},
	{
		name: "Claire Reid",
		initials: "CR",
		bg: "bg-light-blue-focus",
		src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/3.png",
	},
	{
		name: "Lucas Meyer",
		initials: "LM",
		bg: "bg-red-focus",
		src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/4.png",
	},
] as const

export function ScreenTimeCard() {
	return (
		<Card className="border-soft flex w-100 shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			<div className="space-y-1">
				<p className="heading-5 text-fg tabular-nums">3h 17m</p>
				<p className="text-fg-secondary text-sm leading-5">
					Average Screen Time
				</p>
			</div>

			{/* Stacked Bar Chart */}
			<div className="mt-5 flex flex-1 flex-col">
				<div className="flex min-h-28 flex-1 items-stretch gap-3">
					{/* Y-Axis Labels centered on each gridline */}
					<div className="text-fg-secondary relative w-6 shrink-0 text-right text-xs leading-none tabular-nums">
						{SCREEN_TIME_Y_TICKS.map((tick) => (
							<span
								key={tick.label}
								className="absolute right-0 -translate-y-1/2"
								style={{ top: tick.top }}>
								{tick.label}
							</span>
						))}
					</div>

					{/* Plot Area */}
					<div className="relative flex-1">
						<div className="pointer-events-none absolute inset-0">
							{SCREEN_TIME_Y_TICKS.map((tick, index) => (
								<span
									key={tick.label}
									className="border-soft absolute inset-x-0 border-t"
									style={
										index === SCREEN_TIME_Y_TICKS.length - 1
											? { bottom: 0 }
											: { top: tick.top }
									}
								/>
							))}
						</div>

						<div className="absolute inset-0 z-10 flex items-end justify-between px-2">
							{SCREEN_TIME_BARS.map((bar) => {
								const total = bar.primary + bar.secondary + bar.tertiary
								return (
									<div
										key={bar.day}
										className="bg-elevation-level1 flex w-8 flex-col gap-px overflow-hidden rounded-[4px]"
										style={{ height: `${total}%` }}>
										{bar.tertiary > 0 && (
											<div
												className="bg-chart-primary-focus w-full"
												style={{ flexGrow: bar.tertiary }}
											/>
										)}
										{bar.secondary > 0 && (
											<div
												className="bg-chart-primary-border w-full"
												style={{ flexGrow: bar.secondary }}
											/>
										)}
										{bar.primary > 0 && (
											<div
												className="bg-chart-primary w-full"
												style={{ flexGrow: bar.primary }}
											/>
										)}
									</div>
								)
							})}
						</div>
					</div>
				</div>

				{/* X-Axis Labels */}
				<div className="mt-3 flex items-center gap-3">
					<span className="w-6 shrink-0" />
					<div className="text-fg-secondary flex flex-1 justify-between px-2 text-xs leading-4">
						{SCREEN_TIME_BARS.map((bar) => (
							<span key={bar.day} className="w-8 text-center">
								{bar.day}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* App Breakdown */}
			<div className="mt-4 space-y-1.5">
				{SCREEN_TIME_APPS.map((app) => (
					<div
						key={app.name}
						className="body-13 flex items-center justify-between">
						<div className="flex items-center gap-2.5 pl-0.5">
							<span
								className={cn("h-3.5 w-1.5 shrink-0 rounded-full", app.swatch)}
							/>
							<span className="text-fg-secondary">{app.name}</span>
						</div>
						<span className="text-fg font-medium tabular-nums">
							{app.duration}
						</span>
					</div>
				))}
			</div>

			<Button
				variant="soft"
				color="neutral"
				size="sm"
				className="mt-4 w-full justify-center">
				View All
				<ArrowRight />
			</Button>
		</Card>
	)
}

const SPRING_PILL = { type: "spring", stiffness: 520, damping: 36 } as const

export function PriceRangeCard() {
	const idPrefix = React.useId()
	const [range, setRange] = React.useState<[number, number]>([5000, 10000])
	const [selectedPreset, setSelectedPreset] = React.useState("5000-10000")

	const handleReset = () => {
		setRange([5000, 10000])
		setSelectedPreset("5000-10000")
	}

	return (
		<Card className="border-soft flex w-80 shrink-0 flex-col gap-0 overflow-hidden p-0 shadow-none">
			<div className="px-3.5 pt-3.5 pb-4">
				<div className="flex items-center justify-between">
					<span className="text-fg-tertiary text-xs leading-4 font-medium tracking-wide uppercase">
						Filter by price range
					</span>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Reset price range"
						onClick={handleReset}
						className="text-fg-tertiary">
						<RotateCw />
					</CompactButton>
				</div>

				<div className="mt-5">
					<Label className="text-fg block text-sm leading-5 font-medium">
						Price Range
					</Label>
					<Slider
						min={0}
						max={Math.max(20000, range[1])}
						step={500}
						value={range}
						onValueChange={(val) => {
							if (val.length === 2) setRange([val[0], val[1]])
						}}
						className="mt-2.5">
						<SliderThumb aria-label="Minimum price" />
						<SliderThumb aria-label="Maximum price" />
					</Slider>
					<div className="text-fg-tertiary mt-2 flex items-center justify-between text-sm leading-5 tabular-nums">
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={range[0]}
								initial={{ opacity: 0, y: 3, filter: "blur(3px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -3, filter: "blur(3px)" }}
								transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}>
								${range[0]}
							</motion.span>
						</AnimatePresence>
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={range[1]}
								initial={{ opacity: 0, y: 3, filter: "blur(3px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -3, filter: "blur(3px)" }}
								transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}>
								${range[1].toLocaleString()}
							</motion.span>
						</AnimatePresence>
					</div>
				</div>

				<Input
					size="md"
					aria-label="Selected minimum price"
					value={`$${range[0]}`}
					onChange={(e) => {
						const parsed = Number(e.target.value.replace(/[^0-9]/g, ""))
						if (!Number.isNaN(parsed)) {
							setRange([Math.min(parsed, range[1]), range[1]])
						}
					}}
					className="bg-elevation-level2 mt-4 tabular-nums"
				/>
			</div>

			<Divider />

			<div className="flex-1 pt-3.5 pb-2">
				<div className="flex items-center justify-between px-3.5 pb-2.5">
					<span className="text-fg-tertiary text-xs leading-4 font-medium tracking-wide uppercase">
						Quick select
					</span>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Reset quick select"
						onClick={handleReset}
						className="text-fg-tertiary">
						<RotateCw />
					</CompactButton>
				</div>

				<RadioGroup
					value={selectedPreset}
					onValueChange={(value) => {
						setSelectedPreset(value)
						const preset = PRICE_PRESETS.find((item) => item.id === value)
						if (preset) setRange(preset.range)
					}}
					className="gap-0.5 px-1.5">
					{PRICE_PRESETS.map((preset) => {
						const active = selectedPreset === preset.id
						return (
							<div key={preset.id} className="relative">
								{active && (
									<motion.span
										layoutId={`${idPrefix}-preset-pill`}
										transition={SPRING_PILL}
										aria-hidden="true"
										className="bg-fill1-alpha pointer-events-none absolute inset-0 rounded-lg"
									/>
								)}
								<Label
									htmlFor={`${idPrefix}-${preset.id}`}
									className={cn(
										"text-fg relative z-10 flex h-8 cursor-pointer items-center gap-2.5 rounded-lg px-2 text-sm leading-5 font-normal transition-colors",
										!active && "hover:bg-fill1-alpha"
									)}>
									<RadioGroupItem
										id={`${idPrefix}-${preset.id}`}
										value={preset.id}
										size="sm"
										className="data-[state=unchecked]:bg-elevation-level2"
									/>
									<span>{preset.label}</span>
								</Label>
							</div>
						)
					})}
				</RadioGroup>
			</div>
		</Card>
	)
}

export function LiveUsersCard() {
	const [hoveredBar, setHoveredBar] = React.useState<number | null>(null)
	const activeCount =
		hoveredBar === null
			? "24,021"
			: (23400 + LIVE_USER_BARS[hoveredBar] * 12).toLocaleString()

	return (
		<Card className="border-soft flex w-87.5 shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			<div className="flex items-start justify-between">
				<div>
					<p className="text-fg-secondary text-xs">
						{hoveredBar === null ? "Live Users" : `${30 - hoveredBar} min ago`}
					</p>
					<p className="text-fg mt-1 text-3xl leading-none font-semibold tracking-tight tabular-nums">
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={activeCount}
								initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
								transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
								className="inline-block">
								{activeCount}
							</motion.span>
						</AnimatePresence>
					</p>
				</div>
				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label="More live user options">
					<MoreHorizontal />
				</CompactButton>
			</div>

			<div className="mt-4">
				<p className="text-fg-secondary mb-2.5 text-xs">
					Active Last 30 Minutes
				</p>
				<div
					className="flex h-11 items-end gap-[3px]"
					onMouseLeave={() => setHoveredBar(null)}>
					{LIVE_USER_BARS.map((height, idx) => (
						<motion.span
							key={idx}
							onMouseEnter={() => setHoveredBar(idx)}
							whileHover={{ scaleY: 1.12 }}
							transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
							className={cn(
								"flex-1 origin-bottom cursor-pointer rounded-t-[2px] transition-colors",
								hoveredBar === idx
									? "bg-chart-primary"
									: "bg-chart-primary-border hover:bg-chart-primary"
							)}
							style={{ height: `${height}%` }}
						/>
					))}
				</div>
			</div>

			<div className="mt-4 space-y-3">
				<div className="text-fg-secondary flex items-center justify-between text-xs">
					<span>City</span>
					<span>Active Users</span>
				</div>
				<div className="space-y-3">
					{LIVE_USER_CITIES.map((item) => (
						<div key={item.city} className="space-y-1.5">
							<div className="flex items-center justify-between text-xs">
								<span className="text-fg font-medium">{item.city}</span>
								<span className="text-fg-secondary tabular-nums">
									{item.count}
								</span>
							</div>
							<Progress
								value={item.percent}
								className="bg-fill2 h-1"
								indicatorClassName="bg-chart-primary"
							/>
						</div>
					))}
				</div>
			</div>

			<Button
				variant="soft"
				color="neutral"
				size="sm"
				className="mt-4 w-full justify-center">
				View Full Report
				<ArrowRight />
			</Button>
		</Card>
	)
}

export function SprintPlanningCard() {
	return (
		<Card className="border-soft flex w-80 shrink-0 flex-col justify-between gap-0 p-4 shadow-none">
			<div>
				<div className="flex items-center justify-between">
					<div className="border-border bg-fill2 text-fg flex size-9 items-center justify-center rounded-lg border">
						<CalendarIcon className="size-5" />
					</div>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="More event options">
						<MoreHorizontal />
					</CompactButton>
				</div>

				<div className="mt-4">
					<p className="text-fg text-base leading-6 font-medium">
						Sprint Planning
					</p>
					<p className="body-13 text-fg-secondary mt-0.5">
						Today, 10:00 – 11:30 AM
					</p>
				</div>

				<div className="text-fg-secondary mt-5 space-y-2 text-sm leading-5">
					<div className="flex items-center gap-2.5">
						<MapPin className="size-4 shrink-0" />
						<span>Engineering Hub</span>
					</div>
					<div className="flex items-center gap-2.5">
						<Bell className="size-4 shrink-0" />
						<span>30 min before</span>
					</div>
				</div>

				<div className="mt-5 flex -space-x-2">
					{SPRINT_ATTENDEES.map((person) => (
						<Avatar
							key={person.name}
							size="sm"
							rounded="circle"
							className={cn(
								"border-elevation-level1 border-2 hover:z-10",
								person.bg
							)}>
							<AvatarImage src={person.src} alt={person.name} />
							<AvatarFallback className="text-[10px]">
								{person.initials}
							</AvatarFallback>
						</Avatar>
					))}
					<Avatar
						size="sm"
						rounded="circle"
						className="border-elevation-level1 border-2 hover:z-10">
						<AvatarFallback className="bg-fill3 text-fg text-xs font-medium">
							+9
						</AvatarFallback>
					</Avatar>
				</div>
			</div>

			<div className="border-border my-2.5 border-t border-dashed" />

			<div>
				<div>
					<p className="body-13 text-fg-secondary">Up Next:</p>
					<p className="text-fg mt-1 text-sm leading-5 font-medium">
						Growth Sync Team Meeting
					</p>
				</div>

				<div className="text-fg-secondary mt-3.5 grid grid-cols-[1fr_auto_1fr] items-center text-sm leading-5">
					<span className="flex items-center gap-2 whitespace-nowrap">
						<CalendarIcon className="size-4 shrink-0" />
						May 11 – 2026
					</span>
					<Divider orientation="vertical" className="h-4" />
					<span className="flex items-center justify-end gap-2 whitespace-nowrap">
						<Video className="size-4 shrink-0" />
						Zoom meeting
					</span>
				</div>

				<div className="mt-5 flex items-center gap-2">
					<Button
						variant="outline"
						color="neutral"
						size="sm"
						className="flex-1">
						View tasks
					</Button>
					<Button variant="strong" color="primary" size="sm" className="flex-1">
						Connect now
					</Button>
				</div>
			</div>
		</Card>
	)
}

type StorePerformancePoint = {
	date: string
	sales: number
	views: number
}

const STORE_PERFORMANCE_SERIES: StorePerformancePoint[] = [
	{ date: "May 1", sales: 500, views: 1650 },
	{ date: "May 4", sales: 740, views: 2350 },
	{ date: "May 7", sales: 860, views: 2920 },
	{ date: "May 10", sales: 720, views: 2680 },
	{ date: "May 14", sales: 512, views: 2410 },
	{ date: "May 18", sales: 565, views: 2890 },
	{ date: "May 21", sales: 610, views: 3180 },
	{ date: "May 25", sales: 580, views: 2960 },
	{ date: "May 28", sales: 545, views: 2740 },
]

const STORE_PERFORMANCE_META = {
	sales: {
		total: "$986.50",
		delta: "+5.3%",
		domain: [0, 1000] as [number, number],
	},
	views: {
		total: "14,820",
		delta: "+8.1%",
		domain: [0, 4200] as [number, number],
	},
} as const

const STORE_PERFORMANCE_CHART_CONFIG = {
	sales: {
		label: "Sales",
		color: "var(--color-chart-primary)",
	},
	views: {
		label: "Views",
		color: "var(--color-chart-primary)",
	},
} satisfies ChartConfig

function StorePerformanceTooltip({
	active,
	payload,
	tab,
}: {
	active?: boolean
	payload?: Array<{
		payload?: (typeof STORE_PERFORMANCE_SERIES)[number]
	}>
	tab: "sales" | "views"
}) {
	if (!active || !payload?.length) {
		return null
	}

	const point = payload[0]?.payload
	if (!point) {
		return null
	}

	return (
		<div className="border-soft bg-elevation-level2 rounded-lg border px-3 py-2 shadow-sm">
			<p className="text-fg-secondary text-[11px] leading-4 whitespace-nowrap">
				{point.date}, 2026
			</p>
			<p className="text-fg mt-0.5 text-sm leading-5 font-semibold tabular-nums">
				{tab === "sales"
					? `$${point.sales.toLocaleString()}`
					: point.views.toLocaleString()}
			</p>
		</div>
	)
}

export function StorePerformanceCard() {
	const [tab, setTab] = React.useState<"sales" | "views">("sales")
	const gradientId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
	const current = STORE_PERFORMANCE_META[tab]

	return (
		<Card className="border-soft flex w-117 shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			<div>
				<p className="text-fg text-sm leading-5 font-medium">
					Store Performance Overview
				</p>
				<div className="mt-1.5 flex items-center justify-between gap-2">
					<div className="flex items-center gap-2.5">
						<p className="heading-4 text-fg tabular-nums">{current.total}</p>
						<Badge
							variant="outline"
							color="neutral"
							size="sm"
							className="bg-fill1 border-soft text-fg-secondary tabular-nums">
							{current.delta}
						</Badge>
					</div>
					<Button
						variant="ghost"
						color="neutral"
						size="xs"
						className="text-fg h-auto gap-1 px-1 py-0.5 text-xs font-medium">
						View Log
						<ArrowUpRight className="size-3.5" />
					</Button>
				</div>

				<Tabs
					value={tab}
					onValueChange={(val) => setTab(val as "sales" | "views")}
					className="mt-4">
					<TabsList width="full" className="h-9">
						<TabsTrigger value="sales">Sales</TabsTrigger>
						<TabsTrigger value="views">Views</TabsTrigger>
					</TabsList>
				</Tabs>
			</div>

			{/* Real Area Chart with Hover Tooltip */}
			<ChartContainer
				config={STORE_PERFORMANCE_CHART_CONFIG}
				initialDimension={{ width: 428, height: 158 }}
				className="[&_.recharts-cartesian-axis-tick_text]:fill-fg-secondary mt-4 aspect-auto min-h-40 w-full flex-1">
				<AreaChart
					accessibilityLayer
					data={STORE_PERFORMANCE_SERIES}
					margin={{ top: 8, right: 16, left: 16, bottom: 0 }}>
					<defs>
						<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
							<stop
								offset="0%"
								stopColor="var(--color-chart-primary)"
								stopOpacity={0.28}
							/>
							<stop
								offset="100%"
								stopColor="var(--color-chart-primary)"
								stopOpacity={0.04}
							/>
						</linearGradient>
					</defs>
					<CartesianGrid vertical={false} stroke="var(--color-soft)" />
					<XAxis
						dataKey="date"
						interval={3}
						tickLine={false}
						axisLine={false}
						tickMargin={8}
						tick={{ fill: "var(--color-fg-secondary)", fontSize: 12 }}
					/>
					<YAxis hide domain={current.domain} />
					<ChartTooltip
						cursor={{ stroke: "var(--color-border)", strokeWidth: 1 }}
						content={<StorePerformanceTooltip tab={tab} />}
					/>
					<Area
						dataKey={tab}
						type="natural"
						isAnimationActive={false}
						fill={`url(#${gradientId})`}
						stroke="var(--color-chart-primary)"
						strokeWidth={1.5}
						activeDot={{
							r: 4.5,
							fill: "var(--color-elevation-level1)",
							stroke: "var(--color-chart-primary)",
							strokeWidth: 2,
						}}
					/>
				</AreaChart>
			</ChartContainer>

			{/* Legend & Upsell Footer */}
			<div className="mt-3 flex items-center gap-3 text-xs leading-4">
				<span className="text-fg flex shrink-0 items-center gap-2 font-medium">
					<span className="bg-chart-primary size-2.5 rounded-[3px]" />
					Organic
				</span>
				<Divider orientation="vertical" className="h-3.5" />
				<span className="text-fg-tertiary flex min-w-0 items-center gap-1.5">
					<Lock className="size-3.5 shrink-0" />
					<span className="shrink-0">Sponsored</span>
					<span className="text-fg truncate font-medium">
						Upgrade to unlock (Learn More)
					</span>
					<ChevronRight className="text-fg-secondary size-3.5 shrink-0" />
				</span>
			</div>
		</Card>
	)
}

const SALES_VOLUME_CELLS = [
	0, 0, 0, 3, 2, 24, 0, 0, 0, 3, 64, 17, 8, 0, 0, 2, 12, 4, 6, 0, 0,
] as const

const SALES_VOLUME_BREAKDOWN = [
	{ label: "Enterprise Subscription", value: "$44,281.21" },
	{ label: "Premium Subscription", value: "$13,890.23" },
	{ label: "Addons", value: "$7,289.00" },
] as const

function getSalesCellClass(value: number) {
	if (value >= 50) return "bg-chart-primary text-chart-primary-fg"
	if (value >= 20) return "bg-chart-primary-hover text-chart-primary-fg"
	if (value >= 10) return "bg-chart-primary-border text-fg"
	if (value > 0) return "bg-chart-primary-focus text-fg"
	return "bg-fill2 text-fg-tertiary"
}

const SALES_VOLUME_PERIODS = [
	{ value: "last-month", label: "Last Month" },
	{ value: "last-quarter", label: "Last Quarter" },
	{ value: "last-year", label: "Last Year" },
] as const

export function SalesVolumeCard() {
	const [period, setPeriod] = React.useState("last-month")

	return (
		<Card className="border-soft flex w-100 shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			<div className="flex items-start justify-between gap-2">
				<div>
					<p className="text-fg-secondary text-sm leading-5">Sales Volume</p>
					<p className="heading-5 text-fg mt-1 tabular-nums">$64,328.68</p>
				</div>
				<NonModalSelect
					size="sm"
					value={period}
					onValueChange={setPeriod}
					options={SALES_VOLUME_PERIODS}
					ariaLabel="Select sales period"
					className="text-fg-secondary h-auto w-auto gap-1 border-0 bg-transparent px-1 py-0.5 text-xs shadow-none"
				/>
			</div>

			{/* 3x7 Sales Activity Grid */}
			<div className="mt-4 grid grid-cols-7 gap-1.5">
				{SALES_VOLUME_CELLS.map((value, index) => (
					<span
						key={index}
						className={cn(
							"flex h-8 items-center justify-center rounded-lg text-xs font-medium tabular-nums",
							getSalesCellClass(value)
						)}>
						{value === 0 ? "00" : value}
					</span>
				))}
			</div>

			{/* Subscription Breakdown */}
			<div className="divide-soft mt-4 divide-y">
				{SALES_VOLUME_BREAKDOWN.map((item) => (
					<div
						key={item.label}
						className="flex items-center justify-between py-2.5 text-xs leading-4 first:pt-0 last:pb-0">
						<span className="text-fg-secondary">{item.label}</span>
						<span className="text-fg font-medium tabular-nums">
							{item.value}
						</span>
					</div>
				))}
			</div>

			<Button
				variant="soft"
				color="neutral"
				size="sm"
				className="mt-4 w-full justify-center">
				View Full Report
				<ArrowRight />
			</Button>
		</Card>
	)
}

const TRAFFIC_SOURCES = [
	{ name: "Organic Search", count: 1230, percent: 100 },
	{ name: "Direct Visit", count: 880, percent: 90 },
	{ name: "Reddit", count: 223, percent: 70 },
	{ name: "Chat GPT", count: 221, percent: 40 },
	{ name: "Github", count: 153, percent: 20 },
] as const

export function TrafficSourceCard() {
	return (
		<Card className="border-soft flex w-100 shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			<div className="flex items-start justify-between gap-2">
				<div>
					<p className="text-fg text-base leading-6 font-semibold">
						Traffic Source
					</p>
					<p className="text-fg-secondary mt-0.5 text-xs leading-4">
						Most common referring domains for your users
					</p>
				</div>
				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label="More traffic source options">
					<MoreHorizontal />
				</CompactButton>
			</div>

			<div className="mt-4 space-y-3">
				{TRAFFIC_SOURCES.map((source) => (
					<div key={source.name} className="space-y-1.5">
						<div className="flex items-center justify-between text-xs leading-4">
							<span className="text-fg font-medium">{source.name}</span>
							<span className="text-fg-secondary tabular-nums">
								{source.count}
							</span>
						</div>
						<Progress
							value={source.percent}
							className="bg-fill2 h-2.5 rounded-[4px]"
							indicatorClassName="bg-chart-primary rounded-[4px]"
						/>
					</div>
				))}
			</div>

			<Button
				variant="soft"
				color="neutral"
				size="sm"
				className="mt-4 w-full justify-center">
				Open settings
				<ArrowRight />
			</Button>
		</Card>
	)
}

type FilterCondition = {
	id: string
	conjunction: "And" | "Or"
	field: string
	operator: string
	value: string
}

const INITIAL_FILTER_CONDITIONS: FilterCondition[] = [
	{
		id: "cond-1",
		conjunction: "And",
		field: "Assignee",
		operator: "is",
		value: "Alex Johnson",
	},
	{
		id: "cond-2",
		conjunction: "And",
		field: "Priority",
		operator: "is",
		value: "High",
	},
	{
		id: "cond-3",
		conjunction: "And",
		field: "Status",
		operator: "is not",
		value: "Done",
	},
]

const FILTER_FIELDS = ["Assignee", "Priority", "Status"] as const
const FILTER_OPERATORS = ["is", "is not", "contains"] as const
const FILTER_VALUES: Record<string, readonly string[]> = {
	Assignee: ["Alex Johnson", "Maya Lin", "Noah Patel"],
	Priority: ["High", "Medium", "Low"],
	Status: ["Done", "In Progress", "Backlog"],
}

export function AdvancedFiltersCard() {
	const [conditions, setConditions] = React.useState<FilterCondition[]>(
		INITIAL_FILTER_CONDITIONS
	)

	const updateCondition = (
		id: string,
		patch: Partial<Omit<FilterCondition, "id">>
	) => {
		setConditions((prev) =>
			prev.map((cond) => (cond.id === id ? { ...cond, ...patch } : cond))
		)
	}

	const removeCondition = (id: string) => {
		setConditions((prev) =>
			prev.length > 1 ? prev.filter((cond) => cond.id !== id) : prev
		)
	}

	const addCondition = () => {
		if (conditions.length >= 4) return
		setConditions((prev) => [
			...prev,
			{
				id: `cond-${Date.now()}`,
				conjunction: "And",
				field: "Status",
				operator: "is",
				value: "In Progress",
			},
		])
	}

	const handleReset = () => {
		setConditions(INITIAL_FILTER_CONDITIONS)
	}

	return (
		<Card className="border-soft flex w-143 shrink-0 flex-col justify-between gap-0 overflow-hidden p-0 shadow-none">
			<div className="border-soft flex items-start justify-between gap-3 border-b px-5 py-4">
				<div className="flex items-center gap-3">
					<span className="bg-fill3 text-fg flex size-10 shrink-0 items-center justify-center rounded-full">
						<Filter className="size-4" />
					</span>
					<div>
						<p className="text-fg text-base leading-6 font-semibold">
							Advanced Filters
						</p>
						<p className="text-fg-secondary text-xs leading-4">
							Changing these filters may affect your search results.
						</p>
					</div>
				</div>
				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label="Close advanced filters"
					className="text-fg-tertiary">
					<X />
				</CompactButton>
			</div>

			<div className="flex-1 space-y-3 px-5 py-5">
				{conditions.map((cond, index) => {
					const valueOptions = FILTER_VALUES[cond.field] ?? FILTER_VALUES.Status
					return (
						<div key={cond.id} className="flex items-center gap-2.5">
							{index === 0 ? (
								<span className="text-fg w-19 shrink-0 pl-1 text-sm font-medium">
									Where
								</span>
							) : (
								<NonModalSelect
									value={cond.conjunction}
									onValueChange={(val) =>
										updateCondition(cond.id, {
											conjunction: val as "And" | "Or",
										})
									}
									options={[
										{ value: "And", label: "And" },
										{ value: "Or", label: "Or" },
									]}
									ariaLabel="Filter conjunction"
									className="bg-elevation-level2 w-19 shrink-0"
								/>
							)}

							<NonModalSelect
								value={cond.field}
								onValueChange={(field) =>
									updateCondition(cond.id, {
										field,
										value: FILTER_VALUES[field]?.[0] ?? cond.value,
									})
								}
								options={FILTER_FIELDS.map((field) => ({
									value: field,
									label: field,
								}))}
								ariaLabel="Filter field"
								className="bg-elevation-level2 w-34 shrink-0"
							/>

							<NonModalSelect
								value={cond.operator}
								onValueChange={(operator) =>
									updateCondition(cond.id, { operator })
								}
								options={FILTER_OPERATORS.map((op) => ({
									value: op,
									label: op,
								}))}
								ariaLabel="Filter operator"
								className="bg-elevation-level2 w-34 shrink-0"
							/>

							<NonModalSelect
								value={cond.value}
								onValueChange={(value) => updateCondition(cond.id, { value })}
								options={valueOptions.map((option) => ({
									value: option,
									label: option,
								}))}
								ariaLabel="Filter value"
								className="bg-elevation-level2 min-w-0 flex-1"
							/>

							<CompactButton
								variant="ghost"
								color="neutral"
								size="sm"
								aria-label="Remove condition"
								onClick={() => removeCondition(cond.id)}
								className="text-fg-tertiary shrink-0">
								<X />
							</CompactButton>
						</div>
					)
				})}

				<Button
					variant="soft"
					color="neutral"
					size="sm"
					onClick={addCondition}
					disabled={conditions.length >= 4}>
					<Plus />
					Add condition
				</Button>
			</div>

			<div className="border-soft flex items-center justify-end gap-2.5 border-t px-5 py-3.5">
				<Button
					variant="outline"
					color="neutral"
					size="sm"
					onClick={handleReset}>
					Reset
				</Button>
				<Button variant="strong" color="primary" size="sm">
					Apply filters
				</Button>
			</div>
		</Card>
	)
}
