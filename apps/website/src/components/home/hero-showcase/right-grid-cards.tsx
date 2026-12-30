"use client"

import * as React from "react"
import { subDays, subMonths } from "date-fns"
import { AnimatePresence, motion } from "motion/react"
import type { DateRange } from "react-day-picker"
import { Scatter, ScatterChart, XAxis, YAxis, usePlotArea } from "recharts"
import { cn } from "@/lib/utils"
import { createIconSlot } from "@/registry/icon/icon-library"
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	AvatarIndicator,
	AvatarStatus,
} from "@/registry/ui/avatar"

const BadgeCheck = createIconSlot("badge-check")
const Bookmark = createIconSlot("pin")
const Building2 = createIconSlot("building")
const Check = createIconSlot("check")
const Clock = createIconSlot("clock")
const CloudUpload = createIconSlot("upload")
const Hourglass = createIconSlot("timer")
const MoreHorizontal = createIconSlot("threeDot")
const RotateCw = createIconSlot("repeat")
const Share2 = createIconSlot("send")
const X = createIconSlot("cross")
import { Badge } from "@/registry/ui/badge"
import { Button, CompactButton } from "@/registry/ui/button"
import { Calendar } from "@/registry/ui/calendar"
import { Card } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Checkbox } from "@/registry/ui/checkbox"
import { Divider } from "@/registry/ui/divider"
import { Label } from "@/registry/ui/label"
import { Progress } from "@/registry/ui/progress"
import { ScrollArea } from "@/registry/ui/scroll-area"
import {
	Stepper,
	StepperDescription,
	StepperIndicator,
	StepperItem,
	StepperNav,
	StepperSeparator,
	StepperTitle,
	StepperTrigger,
} from "@/registry/ui/stepper"
import { PdfIcon } from "./left-column-cards"

const SPRING_PILL = { type: "spring", stiffness: 520, damping: 36 } as const

const BASE_DATE = new Date(2027, 0, 20)

const DATE_SHORTCUTS = [
	{ id: "today", label: "Today", range: { from: BASE_DATE, to: BASE_DATE } },
	{
		id: "last-7",
		label: "Last 7 days",
		range: { from: subDays(BASE_DATE, 7), to: BASE_DATE },
	},
	{
		id: "last-30",
		label: "Last 30 days",
		range: { from: subDays(BASE_DATE, 30), to: BASE_DATE },
	},
	{
		id: "last-3m",
		label: "Last 3 months",
		range: { from: subMonths(BASE_DATE, 3), to: BASE_DATE },
	},
	{
		id: "last-6m",
		label: "Last 6 months",
		range: { from: subMonths(BASE_DATE, 6), to: BASE_DATE },
	},
	{
		id: "last-12m",
		label: "Last 12 months",
		range: { from: subMonths(BASE_DATE, 12), to: BASE_DATE },
	},
	{
		id: "custom",
		label: "Custom",
		range: { from: new Date(2027, 0, 8), to: new Date(2027, 0, 20) },
	},
] as const

const TIME_SLOTS = [
	"8:00 am",
	"8:15 am",
	"8:30 am",
	"8:45 am",
	"9:00 am",
	"9:15 am",
	"9:30 am",
	"9:45 am",
	"10:00 am",
	"10:15 am",
] as const

const STATUS_FILTERS = [
	{
		id: "backlog",
		label: "Backlog",
		dot: "bg-fg-tertiary",
		count: 14,
		checked: true,
	},
	{
		id: "in-progress",
		label: "In Progress",
		dot: "bg-info",
		count: 90,
		checked: false,
	},
	{
		id: "in-review",
		label: "In Review",
		dot: "bg-warning",
		count: 32,
		checked: false,
	},
	{
		id: "completed",
		label: "Completed",
		dot: "bg-success",
		count: 261,
		checked: true,
	},
	{
		id: "blocked",
		label: "Blocked",
		dot: "bg-error",
		count: 52,
		checked: false,
	},
] as const

const ACTIVITY_FILTERS = [
	{ id: "14d", label: "Active in the Last two week", checked: false },
	{ id: "28d", label: "Active in the Last four week", checked: true },
	{
		id: "none",
		label: "Without activity in the last four weeks",
		checked: false,
	},
] as const

const TEAM_MEMBERS = [
	{
		id: "liam",
		name: "Liam Garcia",
		initials: "LG",
		count: 14,
		bg: "bg-light-blue-focus",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/12.png",
	},
	{
		id: "emma",
		name: "Emma Wilson",
		initials: "EW",
		count: 55,
		bg: "bg-rose-focus",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/14.png",
	},
] as const

export function DateTimePickerCard() {
	const layoutScope = React.useId()
	const [shortcut, setShortcut] = React.useState("custom")
	const [selectedRange, setSelectedRange] = React.useState<
		DateRange | undefined
	>({
		from: new Date(2027, 0, 8),
		to: new Date(2027, 0, 20),
	})
	const [selectedTime, setSelectedTime] = React.useState("8:15 am")
	const [applied, setApplied] = React.useState(false)
	const applyTimerRef = React.useRef<number | undefined>(undefined)

	React.useEffect(() => {
		return () => {
			if (applyTimerRef.current !== undefined) {
				window.clearTimeout(applyTimerRef.current)
			}
		}
	}, [])

	const handleApply = () => {
		setApplied(true)
		if (applyTimerRef.current !== undefined) {
			window.clearTimeout(applyTimerRef.current)
		}
		applyTimerRef.current = window.setTimeout(() => setApplied(false), 1400)
	}

	return (
		<Card className="border-soft w-full shrink-0 gap-0 overflow-hidden p-0 shadow-none">
			<div className="flex">
				<div className="border-soft flex w-36 shrink-0 flex-col gap-0.5 border-r p-2.5">
					<span className="text-fg-tertiary px-2 py-1.5 text-[11px] font-medium tracking-wide uppercase">
						Select Date
					</span>
					{DATE_SHORTCUTS.map((item) => {
						const active = shortcut === item.id
						return (
							<div key={item.id} className="relative">
								{active && (
									<motion.span
										layoutId={`${layoutScope}-date-shortcut`}
										transition={SPRING_PILL}
										aria-hidden="true"
										className="bg-fill2 pointer-events-none absolute inset-0 rounded-md"
									/>
								)}
								<Button
									variant="ghost"
									color="neutral"
									size="xs"
									onClick={() => {
										setShortcut(item.id)
										setSelectedRange(item.range)
									}}
									className={cn(
										"relative z-10 w-full justify-start font-normal",
										active
											? "text-fg font-medium hover:bg-transparent"
											: "text-fg-secondary"
									)}>
									{item.label}
								</Button>
							</div>
						)
					})}
				</div>

				<div className="flex min-w-0 flex-1 flex-col">
					<div className="flex flex-1">
						<div className="border-soft flex flex-1 items-center justify-center border-r p-3">
							<Calendar
								mode="range"
								defaultMonth={new Date(2027, 0, 1)}
								selected={selectedRange}
								onSelect={(next) => {
									setSelectedRange(next)
									setShortcut("custom")
								}}
								className="rounded-none border-0 bg-transparent p-0 shadow-none"
							/>
						</div>

						<div className="flex w-41 shrink-0 flex-col">
							<span className="text-fg-tertiary px-3 pt-3 pb-1.5 text-[11px] font-medium tracking-wide uppercase">
								Select Time
							</span>
							<ScrollArea className="h-[268px] px-1.5 pb-2">
								<div className="flex flex-col gap-0.5">
									{TIME_SLOTS.map((slot) => {
										const active = selectedTime === slot
										return (
											<div key={slot} className="relative">
												{active && (
													<motion.span
														layoutId={`${layoutScope}-time-slot`}
														transition={SPRING_PILL}
														aria-hidden="true"
														className="bg-fill2 pointer-events-none absolute inset-0 rounded-md"
													/>
												)}
												<Button
													variant="ghost"
													color="neutral"
													size="xs"
													onClick={() => setSelectedTime(slot)}
													className={cn(
														"relative z-10 w-full justify-between font-normal tabular-nums",
														active
															? "text-fg font-medium hover:bg-transparent"
															: "text-fg-secondary"
													)}>
													<span>{slot}</span>
													<AnimatePresence initial={false}>
														{active && (
															<motion.span
																key="check"
																initial={{
																	opacity: 0,
																	scale: 0.6,
																	filter: "blur(2px)",
																}}
																animate={{
																	opacity: 1,
																	scale: 1,
																	filter: "blur(0px)",
																}}
																exit={{
																	opacity: 0,
																	scale: 0.6,
																	filter: "blur(2px)",
																}}
																transition={{
																	duration: 0.16,
																	ease: [0.22, 1, 0.36, 1],
																}}
																className="inline-flex">
																<Check className="size-4" />
															</motion.span>
														)}
													</AnimatePresence>
												</Button>
											</div>
										)
									})}
								</div>
							</ScrollArea>
						</div>
					</div>

					<div className="border-soft flex items-center justify-end gap-2 border-t px-3 py-2.5">
						<motion.div whileTap={{ scale: 0.96 }}>
							<Button
								variant="outline"
								color="neutral"
								size="xs"
								onClick={() => {
									setShortcut("custom")
									setSelectedRange({
										from: new Date(2027, 0, 8),
										to: new Date(2027, 0, 20),
									})
									setSelectedTime("8:15 am")
									setApplied(false)
								}}>
								Cancel
							</Button>
						</motion.div>
						<motion.div whileTap={{ scale: 0.96 }}>
							<Button
								variant="strong"
								color="primary"
								size="xs"
								onClick={handleApply}
								className="min-w-16 overflow-hidden">
								<AnimatePresence mode="wait" initial={false}>
									<motion.span
										key={applied ? "applied" : "apply"}
										initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
										animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
										exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
										transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
										className="inline-flex items-center gap-1">
										{applied ? (
											<>
												<Check className="size-3" />
												Applied
											</>
										) : (
											"Apply"
										)}
									</motion.span>
								</AnimatePresence>
							</Button>
						</motion.div>
					</div>
				</div>
			</div>
		</Card>
	)
}

export function StatusFilterCard() {
	const [statuses, setStatuses] = React.useState<Record<string, boolean>>(() =>
		Object.fromEntries(STATUS_FILTERS.map((s) => [s.id, s.checked]))
	)
	const [activities, setActivities] = React.useState<Record<string, boolean>>(
		() => Object.fromEntries(ACTIVITY_FILTERS.map((a) => [a.id, a.checked]))
	)
	const [members, setMembers] = React.useState<Record<string, boolean>>({})

	const resetStatuses = () =>
		setStatuses(
			Object.fromEntries(STATUS_FILTERS.map((s) => [s.id, s.checked]))
		)
	const resetActivities = () =>
		setActivities(
			Object.fromEntries(ACTIVITY_FILTERS.map((a) => [a.id, a.checked]))
		)
	const resetMembers = () => setMembers({})

	return (
		<Card className="border-soft h-full w-full shrink-0 gap-0 overflow-hidden p-0 shadow-none">
			<div className="space-y-3 p-4">
				<div className="flex items-center justify-between">
					<span className="text-fg-tertiary text-[11px] font-medium tracking-wide uppercase">
						Status
					</span>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Reset status filters"
						onClick={resetStatuses}
						className="text-fg-tertiary">
						<RotateCw />
					</CompactButton>
				</div>
				<div className="space-y-2.5">
					{STATUS_FILTERS.map((item) => {
						const checked = !!statuses[item.id]
						return (
							<motion.div
								key={item.id}
								whileTap={{ scale: 0.985 }}
								transition={{ duration: 0.1 }}>
								<Label
									htmlFor={`hero-status-${item.id}`}
									className="text-fg-secondary flex cursor-pointer items-center gap-2.5 text-xs font-normal">
									<Checkbox
										id={`hero-status-${item.id}`}
										checked={checked}
										className="data-[state=unchecked]:bg-elevation-level2"
										onCheckedChange={(next) =>
											setStatuses((prev) => ({
												...prev,
												[item.id]: next === true,
											}))
										}
									/>
									<span
										className={cn(
											"size-1.5 shrink-0 rounded-full transition-transform duration-200",
											item.dot,
											checked && "scale-125"
										)}
									/>
									<span
										className={cn(
											"flex-1 truncate transition-colors duration-150",
											checked ? "text-fg font-medium" : "text-fg-secondary"
										)}>
										{item.label}
									</span>
									<Badge
										variant="outline"
										color="neutral"
										size="sm"
										className="bg-fill1 border-soft text-fg-secondary h-5 min-w-6 justify-center px-1.5 text-[10px] tabular-nums">
										{item.count}
									</Badge>
								</Label>
							</motion.div>
						)
					})}
				</div>
			</div>

			<Divider />

			<div className="space-y-3 p-4">
				<div className="flex items-center justify-between">
					<span className="text-fg-tertiary text-[11px] font-medium tracking-wide uppercase">
						Activity
					</span>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Reset activity filters"
						onClick={resetActivities}
						className="text-fg-tertiary">
						<RotateCw />
					</CompactButton>
				</div>
				<div className="space-y-2.5">
					{ACTIVITY_FILTERS.map((item) => {
						const checked = !!activities[item.id]
						return (
							<motion.div
								key={item.id}
								whileTap={{ scale: 0.985 }}
								transition={{ duration: 0.1 }}>
								<Label
									htmlFor={`hero-activity-${item.id}`}
									className="text-fg-secondary flex cursor-pointer items-center gap-2.5 text-xs font-normal">
									<Checkbox
										id={`hero-activity-${item.id}`}
										checked={checked}
										className="data-[state=unchecked]:bg-elevation-level2"
										onCheckedChange={(next) =>
											setActivities((prev) => ({
												...prev,
												[item.id]: next === true,
											}))
										}
									/>
									<span
										className={cn(
											"truncate transition-colors duration-150",
											checked ? "text-fg font-medium" : "text-fg-secondary"
										)}>
										{item.label}
									</span>
								</Label>
							</motion.div>
						)
					})}
				</div>
			</div>

			<Divider />

			<div className="space-y-3 p-4">
				<div className="flex items-center justify-between">
					<span className="text-fg-tertiary text-[11px] font-medium tracking-wide uppercase">
						Team Members
					</span>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Reset team member filters"
						onClick={resetMembers}
						className="text-fg-tertiary">
						<RotateCw />
					</CompactButton>
				</div>
				<div className="space-y-2.5">
					{TEAM_MEMBERS.map((member) => {
						const checked = !!members[member.id]
						return (
							<motion.div
								key={member.id}
								whileTap={{ scale: 0.985 }}
								transition={{ duration: 0.1 }}>
								<Label
									htmlFor={`hero-member-${member.id}`}
									className="text-fg-secondary flex cursor-pointer items-center gap-2.5 text-xs font-normal">
									<Checkbox
										id={`hero-member-${member.id}`}
										checked={checked}
										className="data-[state=unchecked]:bg-elevation-level2"
										onCheckedChange={(next) =>
											setMembers((prev) => ({
												...prev,
												[member.id]: next === true,
											}))
										}
									/>
									<Avatar size="2xs" rounded="circle" className={member.bg}>
										<AvatarImage src={member.avatar} alt={member.name} />
										<AvatarFallback className="text-[9px]">
											{member.initials}
										</AvatarFallback>
									</Avatar>
									<span
										className={cn(
											"flex-1 truncate transition-colors duration-150",
											checked ? "text-fg font-medium" : "text-fg-secondary"
										)}>
										{member.name}
									</span>
									<Badge
										variant="outline"
										color="neutral"
										size="sm"
										className="bg-fill1 border-soft text-fg-secondary h-5 min-w-6 justify-center px-1.5 text-[10px] tabular-nums">
										{member.count}
									</Badge>
								</Label>
							</motion.div>
						)
					})}
				</div>
			</div>
		</Card>
	)
}

export function WorkingHoursCard() {
	return (
		<Card className="border-soft w-full shrink-0 gap-0 p-0 shadow-none">
			<div className="flex items-center justify-between px-4 py-3">
				<div className="flex items-center gap-2.5">
					<span className="border-soft bg-fill1 text-fg-secondary flex size-7 items-center justify-center rounded-md border">
						<Clock className="size-3.5" />
					</span>
					<span className="text-fg text-sm font-medium">Working Hours</span>
				</div>
				<Button variant="outline" color="neutral" size="xs">
					Details
				</Button>
			</div>

			<Divider />

			<div className="space-y-3.5 p-4">
				<p className="text-fg-secondary text-sm">
					<span className="text-fg font-semibold tabular-nums">09</span> hours{" "}
					<span className="text-fg font-semibold tabular-nums">15</span> minutes
					in total{" "}
					<Hourglass className="text-warning ml-0.5 inline size-3.5 align-text-bottom" />
				</p>

				<div className="flex h-3 w-full gap-1.5">
					<span className="bg-chart-primary h-full w-[14%] rounded-[4px]" />
					<span className="bg-chart-primary-border h-full w-[32%] rounded-[4px]" />
					<span className="bg-chart-primary-focus h-full flex-1 rounded-[4px]" />
				</div>

				<div className="text-fg-tertiary flex items-center justify-between text-[11px]">
					<span className="flex items-center gap-1.5">
						<span className="bg-chart-primary size-2 rounded-full" />
						Work: 1h
					</span>
					<span className="flex items-center gap-1.5">
						<span className="bg-chart-primary-border size-2 rounded-full" />
						Food: 1.5h
					</span>
					<span className="flex items-center gap-1.5">
						<span className="bg-chart-primary-focus size-2 rounded-full" />
						Meetings: 5h
					</span>
				</div>
			</div>
		</Card>
	)
}

export function DraftProposalUploadCard() {
	const [paused, setPaused] = React.useState(false)

	return (
		<Card className="border-soft w-full shrink-0 gap-2.5 p-3 shadow-none">
			<div className="flex items-center gap-2.5">
				<PdfIcon className="size-8 shrink-0" />

				<div className="min-w-0 flex-1">
					<p className="text-fg truncate text-xs font-medium">
						Draft_Proposal.pdf
					</p>
					<div className="text-fg-tertiary mt-0.5 flex items-center gap-1.5 text-[11px]">
						<span className="tabular-nums">5 MB / 25 MB</span>
						<span>|</span>
						<CloudUpload className="size-3 shrink-0" />
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={paused ? "paused" : "uploading"}
								initial={{ opacity: 0, y: 3, filter: "blur(3px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -3, filter: "blur(3px)" }}
								transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
								className="truncate">
								{paused ? "Paused" : "Uploading..."}
							</motion.span>
						</AnimatePresence>
					</div>
				</div>

				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label={paused ? "Resume upload" : "Pause upload"}
					onClick={() => setPaused((prev) => !prev)}
					className="self-start">
					<X />
				</CompactButton>
			</div>

			<Progress value={paused ? 0 : 42} className="bg-fill2 h-1" />
		</Card>
	)
}

const HEATMAP_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const
const HEATMAP_MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
] as const
const HEATMAP_COLS = 39

const HEATMAP_LEVELS: number[][] = [
	[
		0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
		2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0,
	],
	[
		2, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
		4, 0, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 0,
	],
	[
		0, 2, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0,
		0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
	],
	[
		0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 3, 0, 0, 0, 3, 0, 0, 0, 2, 0, 0,
		0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 2, 2,
	],
	[
		2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0,
		0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
	],
	[
		0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0,
		0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 2, 0,
	],
	[
		0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
		0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 2, 0, 0, 0,
	],
]

const HEATMAP_SWATCHES = [
	"var(--color-fill2)",
	"var(--color-chart-primary-accent)",
	"var(--color-chart-primary-focus)",
	"var(--color-chart-primary-border)",
	"var(--color-chart-primary)",
] as const

const HEATMAP_MONTH_TICKS = [0, 3, 6, 10, 13, 16, 20, 23, 26, 29, 33, 36]
const HEATMAP_MONTH_BY_TICK: Record<number, string> = Object.fromEntries(
	HEATMAP_MONTH_TICKS.map((tick, idx) => [tick, HEATMAP_MONTHS[idx]])
)

type ActivityPoint = {
	date: string
	week: number
	dayIndex: number
	count: number
	level: 0 | 1 | 2 | 3 | 4
}

const ACTIVITY_POINTS: ActivityPoint[] = (() => {
	const points: ActivityPoint[] = []
	const base = new Date(2026, 0, 4)
	for (let week = 0; week < HEATMAP_COLS; week++) {
		for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
			const level = (HEATMAP_LEVELS[dayIndex]?.[week] ?? 0) as 0 | 1 | 2 | 3 | 4
			const d = new Date(base)
			d.setDate(base.getDate() + week * 7 + dayIndex)
			const count =
				level === 4
					? 18
					: level === 3
						? 12
						: level === 2
							? 7
							: level === 1
								? 3
								: 0
			points.push({
				date: d.toLocaleDateString("en-US", {
					weekday: "short",
					month: "short",
					day: "numeric",
					year: "numeric",
				}),
				week,
				dayIndex,
				count,
				level,
			})
		}
	}
	return points
})()

const ACTIVITY_CHART_CONFIG = {
	contributions: {
		label: "Contributions",
		color: "var(--color-chart-primary)",
	},
} satisfies ChartConfig

function ActivityCell(props: {
	cx?: number
	cy?: number
	payload?: ActivityPoint
}) {
	const { cx, cy, payload } = props
	const plotArea = usePlotArea()
	if (cx == null || cy == null) return null

	const cellW = plotArea ? Math.max(plotArea.width / HEATMAP_COLS - 5, 4) : 15
	const cellH = plotArea ? Math.max(plotArea.height / 7 - 5, 4) : 15
	const size = Math.min(cellW, cellH)
	const level = payload?.level ?? 0

	return (
		<rect
			x={cx - size / 2}
			y={cy - size / 2}
			width={size}
			height={size}
			rx={3}
			ry={3}
			fill={HEATMAP_SWATCHES[level]}
			className="hover:stroke-chart-primary cursor-pointer hover:stroke-[1.5px] hover:opacity-85 focus:outline-none"
		/>
	)
}

const ORDER_STEPS = [
	{ title: "Order Placed", description: "We got your order" },
	{ title: "Packed", description: "Ready to ship" },
	{ title: "Shipped", description: "On the way to you" },
	{ title: "Out for Delivery", description: "With local courier" },
	{ title: "Delivered", description: "Dropped at your door" },
] as const

export function SeraphinaProfileCard() {
	const [bookmarked, setBookmarked] = React.useState(false)

	return (
		<Card className="border-soft w-full gap-4 p-4 shadow-none">
			<div className="flex items-start justify-between">
				<Avatar size="2xl" rounded="circle" className="bg-amber-focus">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/15.png"
						alt="Seraphina Mei"
					/>
					<AvatarFallback>SM</AvatarFallback>
					<AvatarIndicator className="right-2 bottom-2">
						<AvatarStatus variant="online" />
					</AvatarIndicator>
				</Avatar>
				<div className="flex items-center gap-1">
					<CompactButton
						variant="ghost"
						color={bookmarked ? "primary" : "neutral"}
						size="sm"
						aria-label="Bookmark profile"
						aria-pressed={bookmarked}
						onClick={() => setBookmarked((prev) => !prev)}>
						<Bookmark />
					</CompactButton>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Share profile">
						<Share2 />
					</CompactButton>
				</div>
			</div>

			<div className="space-y-0.5">
				<div className="flex items-center gap-1">
					<p className="text-fg text-sm font-semibold">Seraphina Mei</p>
					<BadgeCheck className="fill-info text-elevation-level1 size-4 shrink-0" />
				</div>
				<p className="text-fg-secondary text-xs">seraphina.ux@gmail.com</p>
				<p className="text-fg-tertiary text-xs">Berlin, Germany</p>
			</div>

			<div className="text-fg-secondary space-y-1.5 text-xs">
				<div className="flex items-center gap-2">
					<Building2 className="text-fg-tertiary size-3.5 shrink-0" />
					<span>RadianOs</span>
				</div>
				<div className="flex items-center gap-2">
					<Clock className="text-fg-tertiary size-3.5 shrink-0" />
					<span>Central European Time (CET)</span>
				</div>
			</div>

			<Divider />

			<div className="space-y-2.5">
				<p className="text-fg text-xs font-semibold">Projects</p>
				<div className="flex items-center justify-between text-xs">
					<span className="text-fg-secondary">Radian OS Core</span>
					<Badge color="success" variant="soft" size="sm">
						Active
					</Badge>
				</div>
				<div className="flex items-center justify-between text-xs">
					<span className="text-fg-secondary">API Documentation</span>
					<Badge color="warning" variant="soft" size="sm">
						Review
					</Badge>
				</div>
			</div>

			<div className="flex items-center gap-2 pt-1">
				<Button variant="strong" color="primary" size="sm" className="flex-1">
					Message
				</Button>
				<Button variant="ghost" color="neutral" size="sm" className="flex-1">
					Schedule call
				</Button>
			</div>
		</Card>
	)
}

export function ActivityHeatmapCard() {
	return (
		<Card className="border-soft w-full shrink-0 gap-3 p-5 shadow-none">
			<div className="flex items-start justify-between gap-4">
				<div>
					<p className="text-fg text-sm font-semibold">Activity</p>
					<p className="text-fg-tertiary mt-0.5 text-xs">
						246 Contributions to project in the last year
					</p>
				</div>
				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label="More activity options">
					<MoreHorizontal />
				</CompactButton>
			</div>

			<ChartContainer
				config={ACTIVITY_CHART_CONFIG}
				initialDimension={{ width: 922, height: 152 }}
				className="aspect-auto h-[152px] w-full">
				<ScatterChart margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
					<XAxis
						type="number"
						dataKey="week"
						domain={[-0.5, HEATMAP_COLS - 0.5]}
						ticks={HEATMAP_MONTH_TICKS}
						tickFormatter={(tick) => HEATMAP_MONTH_BY_TICK[tick] ?? ""}
						interval={0}
						tickLine={false}
						axisLine={false}
						tickMargin={6}
						tick={{ fontSize: 11, fill: "var(--color-fg-tertiary)" }}
					/>
					<YAxis
						type="number"
						dataKey="dayIndex"
						domain={[-0.5, 6.5]}
						ticks={[0, 1, 2, 3, 4, 5, 6]}
						tickFormatter={(val) => HEATMAP_DAYS[val] ?? ""}
						width={34}
						interval={0}
						tickLine={false}
						axisLine={false}
						tick={{ fontSize: 11, fill: "var(--color-fg-tertiary)" }}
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
							const item = payload[0]?.payload as ActivityPoint | undefined
							if (!item) return null

							return (
								<div
									className={cn(
										"border-soft bg-elevation-level2 pointer-events-none flex min-w-36 -translate-y-[calc(100%+8px)] flex-col gap-1 rounded-lg border px-3 py-2 shadow-sm",
										item.week < 4
											? "translate-x-2"
											: item.week >= HEATMAP_COLS - 4
												? "-translate-x-[calc(100%+8px)]"
												: "-translate-x-1/2"
									)}>
									<span className="text-fg-secondary text-[11px] font-medium">
										{item.date}
									</span>
									<div className="flex items-center gap-2">
										<span
											className="size-2.5 shrink-0 rounded-[2px]"
											style={{
												backgroundColor: HEATMAP_SWATCHES[item.level],
											}}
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
						data={ACTIVITY_POINTS}
						shape={<ActivityCell />}
						isAnimationActive={false}
					/>
				</ScatterChart>
			</ChartContainer>

			<div className="text-fg-tertiary flex items-center gap-2 text-[11px]">
				<span>Less</span>
				<div className="flex items-center gap-1">
					{HEATMAP_SWATCHES.map((swatch, index) => (
						<span
							key={index}
							className="size-2.5 rounded-[2px]"
							style={{ backgroundColor: swatch }}
						/>
					))}
				</div>
				<span>More</span>
			</div>
		</Card>
	)
}

export function OrderStepperCard() {
	const [activeStep, setActiveStep] = React.useState(3)

	return (
		<Card className="border-soft w-full shrink-0 gap-0 px-6 py-5 shadow-none">
			<Stepper
				value={activeStep}
				onValueChange={setActiveStep}
				indicators={{
					completed: (
						<motion.span
							initial={{ scale: 0.5, opacity: 0, filter: "blur(2px)" }}
							animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
							transition={SPRING_PILL}
							className="inline-flex">
							<Check className="size-3.5 stroke-[2.5]" />
						</motion.span>
					),
					active: (
						<motion.span
							initial={{ scale: 0.4, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							transition={SPRING_PILL}
							className="bg-primary-fg block size-2 rounded-full"
						/>
					),
					inactive: <span className="bg-fill4 block size-2 rounded-full" />,
				}}
				className="w-full">
				<StepperNav>
					{ORDER_STEPS.map((step, index) => (
						<StepperItem
							key={step.title}
							step={index + 1}
							className="relative flex-1 items-start">
							<StepperTrigger className="flex flex-col items-center gap-2.5 rounded-lg transition-transform active:scale-95">
								<StepperIndicator className="data-[state=inactive]:bg-fill1 data-[state=inactive]:border-soft data-[state=active]:ring-primary-border data-[state=active]:ring-offset-elevation-level1 size-6 rounded-[6px] text-xs transition-all duration-200 data-[state=active]:ring-2 data-[state=active]:ring-offset-2 data-[state=inactive]:border">
									{index + 1}
								</StepperIndicator>
								<div className="flex flex-col items-center gap-1 text-center">
									<StepperTitle className="text-fg group-data-[state=inactive]/step:text-fg-tertiary text-sm leading-5 font-medium transition-colors duration-200">
										{step.title}
									</StepperTitle>
									<StepperDescription className="text-fg-secondary group-data-[state=inactive]/step:text-fg-disabled text-xs leading-4 transition-colors duration-200">
										{step.description}
									</StepperDescription>
								</div>
							</StepperTrigger>

							{index < ORDER_STEPS.length - 1 && (
								<StepperSeparator className="bg-soft group-data-[state=completed]/step:bg-fg-tertiary absolute inset-x-0 top-3 left-[calc(50%+1.375rem)] m-0 h-0.5 transition-colors duration-300 group-data-[orientation=horizontal]/stepper-nav:w-[calc(100%-2.75rem)] group-data-[orientation=horizontal]/stepper-nav:flex-none" />
							)}
						</StepperItem>
					))}
				</StepperNav>
			</Stepper>
		</Card>
	)
}
