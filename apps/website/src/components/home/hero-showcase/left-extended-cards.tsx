"use client"

import * as React from "react"
import {
	ArrowLeftRight,
	ArrowRight,
	ArrowUpRight,
	Bell,
	Calendar as CalendarIcon,
	DollarSign,
	FileText,
	Heart,
	HelpCircle,
	LogOut,
	MessageCircle,
	Minus,
	MoreHorizontal,
	Pipette,
	Plus,
	Repeat,
	Settings,
	Share2,
	Sparkles,
	X,
} from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { cn } from "@/lib/utils"
import {
	Avatar,
	AvatarFallback,
	AvatarIndicator,
	AvatarStatus,
} from "@/registry/ui/avatar"
import { Badge } from "@/registry/ui/badge"
import { Button, CompactButton } from "@/registry/ui/button"
import { Card } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import { Input } from "@/registry/ui/input"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

function clamp01(n: number) {
	return Math.min(1, Math.max(0, n))
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
	const c = v * s
	const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
	const m = v - c
	let r = 0
	let g = 0
	let b = 0
	if (h < 60) [r, g, b] = [c, x, 0]
	else if (h < 120) [r, g, b] = [x, c, 0]
	else if (h < 180) [r, g, b] = [0, c, x]
	else if (h < 240) [r, g, b] = [0, x, c]
	else if (h < 300) [r, g, b] = [x, 0, c]
	else [r, g, b] = [c, 0, x]
	return [
		Math.round((r + m) * 255),
		Math.round((g + m) * 255),
		Math.round((b + m) * 255),
	]
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
	const rn = r / 255
	const gn = g / 255
	const bn = b / 255
	const max = Math.max(rn, gn, bn)
	const min = Math.min(rn, gn, bn)
	const l = (max + min) / 2
	if (max === min) return [0, 0, Math.round(l * 100)]
	const d = max - min
	const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
	let h = 0
	if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0)
	else if (max === gn) h = (bn - rn) / d + 2
	else h = (rn - gn) / d + 4
	return [Math.round(h * 60), Math.round(s * 100), Math.round(l * 100)]
}

function rgbToHex(r: number, g: number, b: number) {
	return `#${[r, g, b]
		.map((v) => v.toString(16).padStart(2, "0"))
		.join("")
		.toUpperCase()}`
}

export function ColorFillPickerCard() {
	const [mode, setMode] = React.useState<"HSL" | "RGB" | "HEX">("HSL")
	const [hue, setHue] = React.useState(20)
	const [sat, setSat] = React.useState(0.9)
	const [val, setVal] = React.useState(0.9)
	const [alpha, setAlpha] = React.useState(100)
	const [hueTouched, setHueTouched] = React.useState(false)
	const [canvasTouched, setCanvasTouched] = React.useState(false)

	const canvasRef = React.useRef<HTMLDivElement>(null)
	const hueRef = React.useRef<HTMLDivElement>(null)
	const alphaRef = React.useRef<HTMLDivElement>(null)

	const [r, g, b] = React.useMemo(() => {
		if (!hueTouched && !canvasTouched) return [255, 255, 255] as const
		if (!hueTouched) {
			// Monochrome canvas: top-left white -> right/bottom dark
			const lum = Math.round(clamp01((1 - sat * 0.85) * val) * 255)
			return [lum, lum, lum] as const
		}
		return hsvToRgb(hue, sat, val)
	}, [hue, sat, val, hueTouched, canvasTouched])

	const [hslH, hslS, hslL] = React.useMemo(() => rgbToHsl(r, g, b), [r, g, b])
	const hex = React.useMemo(() => rgbToHex(r, g, b), [r, g, b])

	const updateCanvas = (e: React.PointerEvent<HTMLDivElement>) => {
		const rect = canvasRef.current?.getBoundingClientRect()
		if (!rect) return
		setCanvasTouched(true)
		setSat(clamp01((e.clientX - rect.left) / rect.width))
		setVal(clamp01(1 - (e.clientY - rect.top) / rect.height))
	}

	const updateHue = (e: React.PointerEvent<HTMLDivElement>) => {
		const rect = hueRef.current?.getBoundingClientRect()
		if (!rect) return
		setHueTouched(true)
		const frac = clamp01((e.clientX - rect.left) / rect.width)
		setHue(Math.round(frac * 359))
	}

	const updateAlpha = (e: React.PointerEvent<HTMLDivElement>) => {
		const rect = alphaRef.current?.getBoundingClientRect()
		if (!rect) return
		const frac = clamp01((e.clientX - rect.left) / rect.width)
		setAlpha(Math.round(frac * 100))
	}

	const handleReset = () => {
		setHue(20)
		setSat(0.9)
		setVal(0.9)
		setAlpha(100)
		setHueTouched(false)
		setCanvasTouched(false)
	}

	const handleEyeDropper = async () => {
		const EyeDropperCtor = (
			window as unknown as {
				EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> }
			}
		).EyeDropper
		if (!EyeDropperCtor) return
		try {
			const { sRGBHex } = await new EyeDropperCtor().open()
			const pr = parseInt(sRGBHex.slice(1, 3), 16) / 255
			const pg = parseInt(sRGBHex.slice(3, 5), 16) / 255
			const pb = parseInt(sRGBHex.slice(5, 7), 16) / 255
			const max = Math.max(pr, pg, pb)
			const min = Math.min(pr, pg, pb)
			const d = max - min
			let nextH = 0
			if (d !== 0) {
				if (max === pr) nextH = ((pg - pb) / d + (pg < pb ? 6 : 0)) * 60
				else if (max === pg) nextH = ((pb - pr) / d + 2) * 60
				else nextH = ((pr - pg) / d + 4) * 60
			}
			setHueTouched(true)
			setCanvasTouched(true)
			setHue(Math.round(nextH) % 360)
			setSat(max === 0 ? 0 : d / max)
			setVal(max)
		} catch {
			// User cancelled eyedropper
		}
	}

	const huePercent = hueTouched ? (hue / 359) * 100 : 10
	const selectedRgb = `rgb(${r}, ${g}, ${b})`

	return (
		<Card className="border-soft w-[280px] shrink-0 gap-0 p-0 shadow-none">
			{/* Header */}
			<div className="flex items-center justify-between px-3 pt-3 pb-2.5">
				<span className="text-fg text-sm leading-5 font-medium">Fill</span>
				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label="Reset fill picker"
					onClick={handleReset}
					className="text-fg-tertiary">
					<X />
				</CompactButton>
			</div>

			{/* 266x266 Interactive Saturation / Brightness Canvas */}
			<div className="px-1.5">
				<div
					ref={canvasRef}
					onPointerDown={(e) => {
						e.currentTarget.setPointerCapture(e.pointerId)
						updateCanvas(e)
					}}
					onPointerMove={(e) => {
						if (e.buttons === 1) updateCanvas(e)
					}}
					className="border-border relative aspect-square w-full cursor-crosshair touch-none overflow-hidden rounded-lg border select-none"
					style={{
						background: hueTouched
							? `linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, hsl(${hue}, 100%, 50%))`
							: "radial-gradient(circle at 0% 0%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 28%, rgba(0,0,0,0) 62%), linear-gradient(150deg, #52525b 0%, #18181b 52%, #050506 100%)",
					}}>
					<span
						className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3.5px] border-white bg-transparent"
						style={{
							left: `${sat * 100}%`,
							top: `${(1 - val) * 100}%`,
						}}
					/>
				</div>
			</div>

			{/* Eyedropper + Interactive 16px Hue & Alpha Sliders */}
			<div className="mt-4 flex items-center gap-3 px-2">
				<Button
					variant="soft"
					color="neutral"
					size="md"
					aria-label="Pick color"
					onClick={handleEyeDropper}
					className="bg-fill2 text-fg-secondary size-9 shrink-0 rounded-lg !p-0 [&>svg]:!size-[18px]">
					<Pipette />
				</Button>

				<div className="flex flex-1 flex-col gap-2">
					{/* Hue bar */}
					<div
						ref={hueRef}
						onPointerDown={(e) => {
							e.currentTarget.setPointerCapture(e.pointerId)
							updateHue(e)
						}}
						onPointerMove={(e) => {
							if (e.buttons === 1) updateHue(e)
						}}
						className="relative h-4 w-full cursor-pointer touch-none rounded-full select-none"
						style={{
							background:
								"linear-gradient(to right, #ff0000 0%, #ff8000 12%, #ffff00 24%, #00ff00 38%, #00ffff 54%, #0000ff 68%, #ff00ff 84%, #ff0000 100%)",
						}}>
						<span
							className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-white bg-transparent"
							style={{
								left: `clamp(8px, ${huePercent}%, calc(100% - 8px))`,
							}}
						/>
					</div>

					{/* Alpha bar */}
					<div
						ref={alphaRef}
						onPointerDown={(e) => {
							e.currentTarget.setPointerCapture(e.pointerId)
							updateAlpha(e)
						}}
						onPointerMove={(e) => {
							if (e.buttons === 1) updateAlpha(e)
						}}
						className="relative h-4 w-full cursor-pointer touch-none rounded-full select-none">
						<div
							className="ring-border pointer-events-none absolute inset-0 overflow-hidden rounded-full ring-1 ring-inset"
							style={{
								backgroundImage: `linear-gradient(to right, transparent 0%, ${hueTouched || canvasTouched ? selectedRgb : "var(--color-fill3)"} 100%), repeating-conic-gradient(var(--color-fill3) 0% 25%, var(--color-bg) 0% 50%)`,
								backgroundSize: "100% 100%, 16px 16px",
							}}
						/>
						<span
							className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-white bg-transparent"
							style={{
								left: `clamp(8px, ${alpha}%, calc(100% - 8px))`,
							}}
						/>
					</div>
				</div>
			</div>

			{/* Color Format & Channels */}
			<div className="mt-4 flex items-center gap-2 px-3 pb-4">
				<Select
					value={mode}
					onValueChange={(v) => setMode(v as "HSL" | "RGB" | "HEX")}>
					<SelectTrigger
						size="xs"
						aria-label="Color mode"
						className="border-border text-fg-secondary h-7 w-[80px] shrink-0 rounded-md px-2.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="HSL">HSL</SelectItem>
						<SelectItem value="RGB">RGB</SelectItem>
						<SelectItem value="HEX">HEX</SelectItem>
					</SelectContent>
				</Select>

				{mode === "HEX" ? (
					<div className="border-border bg-bg divide-border grid h-7 flex-1 grid-cols-[1.8fr_1fr] divide-x overflow-hidden rounded-md border text-xs tabular-nums shadow-xs shadow-black/5">
						<span className="text-fg-secondary flex items-center justify-center font-mono">
							{hex}
						</span>
						<span className="text-fg-secondary flex items-center justify-center">
							{alpha}%
						</span>
					</div>
				) : (
					<div className="border-border bg-bg divide-border grid h-7 flex-1 grid-cols-[1fr_1fr_1fr_1.22fr] divide-x overflow-hidden rounded-md border text-xs tabular-nums shadow-xs shadow-black/5">
						<span className="text-fg-secondary flex items-center justify-center">
							{mode === "RGB" ? r : !hueTouched && !canvasTouched ? 255 : hslH}
						</span>
						<span className="text-fg-secondary flex items-center justify-center">
							{mode === "RGB" ? g : !hueTouched && !canvasTouched ? 255 : hslS}
						</span>
						<span className="text-fg-secondary flex items-center justify-center">
							{mode === "RGB" ? b : !hueTouched && !canvasTouched ? 255 : hslL}
						</span>
						<span className="text-fg-secondary flex items-center justify-center">
							{alpha}%
						</span>
					</div>
				)}
			</div>
		</Card>
	)
}

export function AnnaProfileMenuCard() {
	const [themeTab, setThemeTab] = React.useState("light")

	return (
		<Card className="border-soft w-[280px] shrink-0 gap-0 p-1.5 shadow-none">
			<div className="flex items-center gap-2.5 p-2">
				<Avatar size="sm" rounded="square" className="bg-fill2">
					<AvatarFallback className="bg-fill2 text-fg text-xs font-semibold">
						AB
					</AvatarFallback>
					<AvatarIndicator className="right-0.5 bottom-0.5">
						<AvatarStatus variant="online" />
					</AvatarIndicator>
				</Avatar>
				<div className="min-w-0 flex-1">
					<p className="text-fg truncate text-xs font-semibold">Anna Mureum</p>
					<p className="text-fg-tertiary truncate text-[11px]">
						anna@radian.com
					</p>
				</div>
				<Badge
					variant="outline"
					color="neutral"
					size="sm"
					className="bg-fill1 border-soft text-fg-secondary shrink-0 text-[10px]">
					Free Trial
				</Badge>
			</div>

			<div className="px-2 py-1.5">
				<Tabs value={themeTab} onValueChange={setThemeTab}>
					<TabsList width="full" className="h-8">
						<TabsTrigger value="light" className="text-xs">
							Light
						</TabsTrigger>
						<TabsTrigger value="dark" className="text-xs">
							Dark
						</TabsTrigger>
					</TabsList>
				</Tabs>
			</div>

			<Divider className="my-1" />

			<div className="space-y-0.5 py-1">
				<Button
					variant="ghost"
					color="neutral"
					size="xs"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<Bell className="size-3.5" />
					<span>Notifications</span>
				</Button>
				<Button
					variant="ghost"
					color="neutral"
					size="xs"
					className="text-fg-secondary hover:text-fg w-full justify-between font-normal">
					<span className="flex items-center gap-1.5">
						<Settings className="size-3.5" />
						<span>Settings</span>
					</span>
					<span className="text-fg-tertiary text-[11px]">⌘K</span>
				</Button>
				<Button
					variant="ghost"
					color="neutral"
					size="xs"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<FileText className="size-3.5" />
					<span>Documentation</span>
				</Button>
				<Button
					variant="ghost"
					color="neutral"
					size="xs"
					className="text-fg-secondary hover:text-fg w-full justify-between font-normal">
					<span className="flex items-center gap-1.5">
						<HelpCircle className="size-3.5" />
						<span>Help Center</span>
					</span>
					<ArrowUpRight className="text-fg-tertiary size-3.5" />
				</Button>
			</div>

			<Divider className="my-1" />

			<div className="flex items-center justify-between gap-2 p-2">
				<div className="min-w-0">
					<p className="text-fg text-xs font-medium">Free Plan</p>
					<p className="text-fg-tertiary truncate text-[11px]">
						82k Tokens left / Month
					</p>
				</div>
				<Button
					variant="outline"
					color="neutral"
					size="xs"
					className="shrink-0 gap-1 text-[11px]">
					<Sparkles className="text-success size-3" />
					Upgrade
				</Button>
			</div>

			<Divider className="my-1" />

			<div className="pt-0.5">
				<Button
					variant="ghost"
					color="neutral"
					size="xs"
					className="text-fg-secondary hover:text-fg w-full justify-between font-normal">
					<span className="flex items-center gap-1.5">
						<LogOut className="size-3.5" />
						<span>Logout</span>
					</span>
					<span className="text-fg-tertiary text-[11px]">⌥Q</span>
				</Button>
			</div>
		</Card>
	)
}

const CITY_TEMP_ROWS = [
	{
		city: "Atlanta",
		levels: [
			1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 4, 4, 2, 2, 1, 1, 1, 1, 0, 0, 0, 1,
		],
	},
	{
		city: "Austin",
		levels: [
			0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 4, 2, 2, 1, 1, 1, 0, 1, 0, 1, 0, 0,
		],
	},
	{
		city: "Boston",
		levels: [
			0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 4, 4, 2, 2, 1, 1, 0, 1, 0, 0, 0, 0,
		],
	},
	{
		city: "Chicago",
		levels: [
			0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 4, 4, 2, 1, 1, 1, 0, 0, 0, 0, 0, 1,
		],
	},
	{
		city: "Houston",
		levels: [
			0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 2, 2, 4, 2, 2, 1, 2, 1, 1, 0, 0, 0, 0,
		],
	},
	{
		city: "Los Angeles",
		levels: [
			0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 4, 2, 2, 1, 1, 1, 0, 0, 0, 1, 0, 0,
		],
	},
	{
		city: "New York",
		levels: [
			0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 4, 4, 2, 2, 1, 1, 0, 1, 0, 0, 0, 0,
		],
	},
] as const

const CITY_TEMP_HOURS = [
	"12 AM",
	"2 AM",
	"4 AM",
	"6 AM",
	"8 AM",
	"10 AM",
	"12 PM",
	"2 PM",
	"4 PM",
	"6 PM",
	"8 PM",
	"10 PM",
] as const

const TEMP_SWATCHES = [
	"bg-fill2",
	"bg-fill4",
	"bg-fg-tertiary",
	"bg-fg-secondary",
	"bg-primary",
] as const

const LEVEL_TEMPS = [12, 16, 21, 24, 28] as const

function formatHour(hourIdx: number) {
	const h = hourIdx % 12 === 0 ? 12 : hourIdx % 12
	return `${h} ${hourIdx < 12 ? "AM" : "PM"}`
}

export function MajorCitiesTempCard() {
	const [day, setDay] = React.useState("yesterday")
	const readoutRef = React.useRef<HTMLParagraphElement>(null)

	return (
		<Card className="border-soft relative flex h-[352px] w-[756px] shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			<div className="flex items-start justify-between gap-4">
				<div>
					<p className="text-fg-secondary text-sm leading-5">
						Major Cities Average Temperature
					</p>
					<p ref={readoutRef} className="heading-5 text-fg mt-1 tabular-nums">
						22°C
					</p>
				</div>
				<Select value={day} onValueChange={setDay}>
					<SelectTrigger
						size="sm"
						aria-label="Select day"
						className="h-8 w-auto gap-2 rounded-lg px-3 text-sm">
						<CalendarIcon className="text-fg-secondary size-4 shrink-0" />
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="yesterday">Yesterday</SelectItem>
						<SelectItem value="today">Today</SelectItem>
						<SelectItem value="last-7">Last 7 Days</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<div
				className="mt-5 space-y-2.5"
				onMouseLeave={() => {
					if (readoutRef.current) readoutRef.current.textContent = "22°C"
				}}>
				<div className="space-y-1">
					{CITY_TEMP_ROWS.map((row) => (
						<div key={row.city} className="flex items-center gap-3">
							<span className="text-fg-secondary w-[76px] shrink-0 text-xs leading-5">
								{row.city}
							</span>
							<div
								className="grid flex-1 gap-1"
								style={{
									gridTemplateColumns: "repeat(24, minmax(0, 1fr))",
								}}>
								{row.levels.map((level, idx) => (
									<span
										key={idx}
										title={`${row.city} · ${formatHour(idx)}: ${LEVEL_TEMPS[level]}°C`}
										onMouseEnter={() => {
											if (readoutRef.current) {
												readoutRef.current.textContent = `${LEVEL_TEMPS[level]}°C`
											}
										}}
										className={cn(
											"aspect-square w-full cursor-pointer rounded-full transition-transform hover:scale-110",
											TEMP_SWATCHES[level]
										)}
									/>
								))}
							</div>
						</div>
					))}
				</div>

				<div className="flex items-center gap-3 pt-0.5">
					<span className="w-[76px] shrink-0" />
					<div className="text-fg-secondary grid flex-1 grid-cols-12 text-xs leading-4 tabular-nums">
						{CITY_TEMP_HOURS.map((hour) => (
							<span key={hour} className="whitespace-nowrap">
								{hour}
							</span>
						))}
					</div>
				</div>
			</div>

			<div className="text-fg-secondary mt-5 flex items-center justify-center gap-2.5 text-xs leading-4 tabular-nums">
				<span>10°C</span>
				<div className="flex items-center gap-2">
					{TEMP_SWATCHES.map((swatch, idx) => (
						<span key={idx} className={cn("size-3.5 rounded-[3px]", swatch)} />
					))}
				</div>
				<span>28°C</span>
			</div>
		</Card>
	)
}

type GradientStop = {
	id: string
	offset: number
	color: string
	opacity: number
}

const INITIAL_GRADIENT_STOPS: GradientStop[] = [
	{ id: "stop-1", offset: 0, color: "#27272A", opacity: 100 },
	{ id: "stop-2", offset: 100, color: "#94979E", opacity: 100 },
]

function hexWithOpacity(hex: string, opacity: number) {
	const clean = hex.replace("#", "")
	if (clean.length !== 6) return hex
	const r = parseInt(clean.slice(0, 2), 16)
	const g = parseInt(clean.slice(2, 4), 16)
	const b = parseInt(clean.slice(4, 6), 16)
	return `rgba(${r}, ${g}, ${b}, ${(opacity / 100).toFixed(2)})`
}

export function GradientFillCard() {
	const [fillType, setFillType] = React.useState<
		"linear" | "radial" | "angular"
	>("linear")
	const [stops, setStops] = React.useState<GradientStop[]>(
		INITIAL_GRADIENT_STOPS
	)
	const [activeStopId, setActiveStopId] = React.useState<string>("stop-1")
	const barRef = React.useRef<HTMLDivElement>(null)

	const sortedStops = React.useMemo(
		() => [...stops].sort((a, b) => a.offset - b.offset),
		[stops]
	)

	const gradientCss = React.useMemo(() => {
		const stopList = sortedStops
			.map((s) => `${hexWithOpacity(s.color, s.opacity)} ${s.offset}%`)
			.join(", ")
		// Stop track always maps 0%->100% left-to-right so each pin sits directly over its own color
		return `linear-gradient(to right, ${stopList})`
	}, [sortedStops])

	const updateStop = (id: string, patch: Partial<Omit<GradientStop, "id">>) => {
		setStops((prev) =>
			prev.map((stop) => (stop.id === id ? { ...stop, ...patch } : stop))
		)
	}

	const dragStop = (id: string, e: React.PointerEvent<HTMLElement>) => {
		const rect = barRef.current?.getBoundingClientRect()
		if (!rect) return
		const pct = Math.round(clamp01((e.clientX - rect.left) / rect.width) * 100)
		updateStop(id, { offset: pct })
	}

	const handleSwap = () => {
		setStops((prev) =>
			prev.map((stop) => ({ ...stop, offset: 100 - stop.offset }))
		)
	}

	const handleRotate = () => {
		setStops((prev) => {
			if (prev.length < 2) return prev
			const colors = prev.map((s) => s.color)
			return prev.map((stop, idx) => ({
				...stop,
				color: colors[(idx + 1) % colors.length],
			}))
		})
	}

	const handleAddStop = () => {
		if (stops.length >= 4) return
		const id = `stop-${Date.now()}`
		setStops((prev) => [
			...prev,
			{ id, offset: 50, color: "#64748B", opacity: 100 },
		])
		setActiveStopId(id)
	}

	const handleRemoveStop = (id: string) => {
		if (stops.length <= 2) return
		setStops((prev) => prev.filter((s) => s.id !== id))
	}

	const handleReset = () => {
		setFillType("linear")
		setStops(INITIAL_GRADIENT_STOPS)
		setActiveStopId("stop-1")
	}

	return (
		<Card className="border-soft w-[280px] shrink-0 gap-0 overflow-visible p-0 shadow-none">
			<div className="flex items-center justify-between px-3 pt-3 pb-2.5">
				<span className="text-fg text-sm leading-5 font-medium">Fill</span>
				<CompactButton
					variant="ghost"
					color="neutral"
					size="sm"
					aria-label="Reset gradient fill"
					onClick={handleReset}
					className="text-fg-tertiary">
					<X />
				</CompactButton>
			</div>

			<div className="flex items-center justify-between gap-2 px-3">
				<Select
					value={fillType}
					onValueChange={(val) =>
						setFillType(val as "linear" | "radial" | "angular")
					}>
					<SelectTrigger
						size="xs"
						aria-label="Gradient type"
						className="text-fg-secondary h-7 w-[108px] rounded-md px-2.5 text-xs">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="linear">Linear</SelectItem>
						<SelectItem value="radial">Radial</SelectItem>
						<SelectItem value="angular">Angular</SelectItem>
					</SelectContent>
				</Select>

				<div className="flex items-center gap-1.5">
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Swap gradient stops"
						onClick={handleSwap}
						className="text-fg-secondary">
						<ArrowLeftRight />
					</CompactButton>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Rotate gradient"
						onClick={handleRotate}
						className="text-fg-secondary">
						<Repeat />
					</CompactButton>
				</div>
			</div>

			{/* Interactive gradient preview bar with pin stop handles */}
			<div className="mt-4 px-3">
				<div ref={barRef} className="relative select-none">
					<div
						className="border-soft h-9 w-full rounded-md border"
						style={{
							backgroundImage: `${gradientCss}, repeating-conic-gradient(var(--color-fill3) 0% 25%, var(--color-bg) 0% 50%)`,
							backgroundSize: "100% 100%, 10px 10px",
						}}
					/>
					{stops.map((stop) => (
						<span
							key={stop.id}
							role="slider"
							tabIndex={0}
							aria-label={`Gradient stop at ${stop.offset}%`}
							aria-valuemin={0}
							aria-valuemax={100}
							aria-valuenow={stop.offset}
							onPointerDown={(e) => {
								e.currentTarget.setPointerCapture(e.pointerId)
								setActiveStopId(stop.id)
								dragStop(stop.id, e)
							}}
							onPointerMove={(e) => {
								if (e.buttons === 1) dragStop(stop.id, e)
							}}
							onKeyDown={(e) => {
								if (e.key === "ArrowLeft") {
									updateStop(stop.id, { offset: Math.max(0, stop.offset - 5) })
								} else if (e.key === "ArrowRight") {
									updateStop(stop.id, {
										offset: Math.min(100, stop.offset + 5),
									})
								}
							}}
							className={cn(
								"bg-fill2 border-border focus-visible:ring-primary absolute -top-2 flex size-[22px] -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center rounded-[6px] border p-[2.5px] shadow-xs outline-none focus-visible:ring-2",
								activeStopId === stop.id && "z-20"
							)}
							style={{
								left: `${stop.offset}%`,
							}}>
							<span
								className="pointer-events-none size-full rounded-[4px]"
								style={{ backgroundColor: stop.color }}
							/>
							<span className="bg-fill2 border-border pointer-events-none absolute -bottom-[4px] left-1/2 size-[6px] -translate-x-1/2 rotate-45 border-r border-b" />
						</span>
					))}
				</div>
			</div>

			<div className="mt-3.5 space-y-2 px-3 pb-3.5">
				<div className="flex items-center justify-between">
					<span className="text-fg text-sm leading-5 font-medium">Stops</span>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="Add gradient stop"
						onClick={handleAddStop}
						disabled={stops.length >= 4}
						className="text-fg-secondary">
						<Plus />
					</CompactButton>
				</div>

				{stops.map((stop) => (
					<div key={stop.id} className="flex items-center gap-2">
						<Input
							size="xs"
							aria-label={`Stop offset for ${stop.color}`}
							value={`${stop.offset}%`}
							onChange={(e) => {
								const n = Number(e.target.value.replace(/[^0-9]/g, ""))
								if (!Number.isNaN(n)) {
									updateStop(stop.id, { offset: Math.min(100, Math.max(0, n)) })
								}
							}}
							className="bg-bg text-fg-secondary h-7 w-[58px] shrink-0 rounded-md px-2.5 text-left text-xs tabular-nums"
						/>
						<div className="border-alpha bg-bg flex h-7 min-w-0 flex-1 items-center justify-between gap-1.5 rounded-md border px-2 text-xs shadow-xs shadow-black/5">
							<label className="flex min-w-0 cursor-pointer items-center gap-2">
								<span
									className="border-soft relative size-4 shrink-0 overflow-hidden rounded-[4px] border"
									style={{ backgroundColor: stop.color }}>
									<input
										type="color"
										aria-label="Pick stop color"
										value={stop.color}
										onChange={(e) =>
											updateStop(stop.id, {
												color: e.target.value.toUpperCase(),
											})
										}
										className="absolute inset-0 cursor-pointer opacity-0"
									/>
								</span>
								<span className="text-fg-secondary truncate text-xs">
									{stop.color.replace("#", "")}
								</span>
							</label>
							<input
								aria-label="Stop opacity"
								value={`${stop.opacity}%`}
								onChange={(e) => {
									const n = Number(e.target.value.replace(/[^0-9]/g, ""))
									if (!Number.isNaN(n)) {
										updateStop(stop.id, {
											opacity: Math.min(100, Math.max(0, n)),
										})
									}
								}}
								className="text-fg-secondary w-9 bg-transparent text-right text-xs tabular-nums outline-none"
							/>
						</div>
						<CompactButton
							variant="ghost"
							color="neutral"
							size="sm"
							aria-label="Remove stop"
							onClick={() => handleRemoveStop(stop.id)}
							disabled={stops.length <= 2}
							className="text-fg-tertiary shrink-0">
							<Minus />
						</CompactButton>
					</div>
				))}
			</div>
		</Card>
	)
}

export function SocialActionBar() {
	return (
		<div className="flex w-[280px] shrink-0 items-center justify-between px-1 py-1">
			<Button
				variant="ghost"
				color="neutral"
				size="xs"
				className="text-fg-secondary font-normal">
				<Heart className="size-3.5" />
				<span>Like</span>
			</Button>
			<Button
				variant="ghost"
				color="neutral"
				size="xs"
				className="text-fg-secondary font-normal">
				<MessageCircle className="size-3.5" />
				<span>Comment</span>
			</Button>
			<Button
				variant="ghost"
				color="neutral"
				size="xs"
				className="text-fg-secondary font-normal">
				<Share2 className="size-3.5" />
				<span>Share</span>
			</Button>
		</div>
	)
}

export function UnlockGiftCard() {
	return (
		<Card className="border-soft w-[280px] shrink-0 gap-3 p-4 shadow-none">
			<div>
				<p className="text-fg text-sm font-semibold">Unlock gift</p>
				<p className="text-fg-secondary mt-0.5 text-xs">
					Invite 5 friends and get 1 month free.
				</p>
			</div>

			<div className="space-y-1.5">
				<div className="grid grid-cols-5 gap-1.5">
					<span className="bg-primary h-1.5 rounded-full" />
					<span className="bg-primary h-1.5 rounded-full" />
					<span className="bg-fill3 h-1.5 rounded-full" />
					<span className="bg-fill3 h-1.5 rounded-full" />
					<span className="bg-fill3 h-1.5 rounded-full" />
				</div>
				<div className="flex items-center justify-between text-xs">
					<span className="text-fg font-medium">Friends invited</span>
					<span className="text-fg-tertiary tabular-nums">2/5</span>
				</div>
			</div>

			<Button variant="strong" color="primary" size="sm" className="w-full">
				Invite friends
			</Button>
		</Card>
	)
}

type MarketPoint = {
	label: string
	value: number
}

const US_MARKET_SERIES: MarketPoint[] = [
	{ label: "Jan 2", value: 58 },
	{ label: "Jan 7", value: 58 },
	{ label: "Jan 12", value: 62 },
	{ label: "Jan 17", value: 63 },
	{ label: "Jan 22", value: 78 },
	{ label: "Jan 27", value: 63 },
	{ label: "Feb 1", value: 76 },
	{ label: "Feb 6", value: 74 },
	{ label: "Feb 11", value: 64 },
	{ label: "Feb 16", value: 77 },
	{ label: "Feb 21", value: 73 },
	{ label: "Feb 26", value: 76 },
	{ label: "Mar 3", value: 64 },
	{ label: "Mar 8", value: 75 },
	{ label: "Mar 13", value: 72 },
	{ label: "Mar 18", value: 77 },
	{ label: "Mar 23", value: 75 },
	{ label: "Mar 28", value: 73 },
	{ label: "Apr 2", value: 62 },
	{ label: "Apr 7", value: 76 },
	{ label: "Apr 12", value: 57 },
	{ label: "Apr 17", value: 62 },
	{ label: "Apr 22", value: 62 },
	{ label: "Apr 27", value: 71 },
	{ label: "May 2", value: 62 },
	{ label: "May 7", value: 72 },
	{ label: "May 12", value: 73 },
	{ label: "May 17", value: 71 },
	{ label: "May 22", value: 63 },
	{ label: "May 27", value: 73 },
	{ label: "Jun 1", value: 62 },
	{ label: "Jun 6", value: 64 },
	{ label: "Jun 11", value: 72 },
	{ label: "Jun 16", value: 62 },
	{ label: "Jun 21", value: 67 },
	{ label: "Jun 26", value: 64 },
	{ label: "Jul 1", value: 64 },
	{ label: "Jul 6", value: 57 },
	{ label: "Jul 11", value: 71 },
	{ label: "Jul 16", value: 67 },
	{ label: "Jul 21", value: 71 },
	{ label: "Jul 26", value: 65 },
	{ label: "Jul 31", value: 72 },
	{ label: "Aug 5", value: 66 },
	{ label: "Aug 10", value: 74 },
	{ label: "Aug 15", value: 68 },
	{ label: "Aug 20", value: 75 },
	{ label: "Aug 25", value: 62 },
	{ label: "Aug 30", value: 74 },
	{ label: "Sep 4", value: 67 },
	{ label: "Sep 9", value: 76 },
	{ label: "Sep 14", value: 79 },
	{ label: "Sep 19", value: 75 },
	{ label: "Sep 24", value: 84 },
	{ label: "Sep 29", value: 77 },
	{ label: "Oct 4", value: 84 },
	{ label: "Oct 9", value: 83 },
	{ label: "Oct 14", value: 76 },
	{ label: "Oct 19", value: 76 },
	{ label: "Oct 24", value: 77 },
	{ label: "Oct 29", value: 83 },
	{ label: "Nov 3", value: 82 },
	{ label: "Nov 8", value: 81 },
	{ label: "Nov 13", value: 75 },
	{ label: "Nov 18", value: 81 },
	{ label: "Nov 23", value: 66 },
	{ label: "Nov 28", value: 79 },
	{ label: "Dec 1", value: 76 },
	{ label: "Dec 4", value: 65 },
	{ label: "Dec 7", value: 78 },
	{ label: "Dec 10", value: 74 },
	{ label: "Dec 13", value: 83 },
	{ label: "Dec 16", value: 68 },
	{ label: "Dec 19", value: 75 },
	{ label: "Dec 21", value: 65 },
	{ label: "Dec 23", value: 75 },
	{ label: "Dec 25", value: 66 },
	{ label: "Dec 27", value: 76 },
	{ label: "Dec 29", value: 57 },
	{ label: "Dec 30", value: 74 },
	{ label: "Dec 31", value: 75 },
	{ label: "Jan 1", value: 78 },
	{ label: "Jan 3", value: 79 },
	{ label: "Jan 5", value: 75 },
	{ label: "Jan 8", value: 77 },
	{ label: "Jan 10", value: 60 },
	{ label: "Jan 12", value: 74 },
	{ label: "Jan 14", value: 71 },
	{ label: "Jan 16", value: 75 },
	{ label: "Jan 18", value: 73 },
	{ label: "Jan 20", value: 59 },
	{ label: "Jan 22", value: 64 },
	{ label: "Jan 24", value: 58 },
	{ label: "Jan 26", value: 62 },
	{ label: "Jan 28", value: 51 },
	{ label: "Jan 30", value: 56 },
	{ label: "Jan 31", value: 55 },
]

const US_MARKET_TABS = [
	"US",
	"RATES",
	"ASIA",
	"EUROPE",
	"FX",
	"FUTURES",
] as const

const US_MARKET_ROWS = [
	{
		index: "DJIA",
		price: "31,288.26",
		change: "+658.09",
		percent: "+2.15%",
		positive: true,
	},
	{
		index: "S&P 500",
		price: "3,863.16",
		change: "+72.78",
		percent: "+1.92%",
		positive: true,
	},
	{
		index: "Russell 2000",
		price: "1,744.37",
		change: "-36.87",
		percent: "-2.16%",
		positive: false,
	},
] as const

const US_MARKET_CHART_CONFIG = {
	value: {
		label: "Index",
		color: "var(--color-fg)",
	},
} satisfies ChartConfig

function MarketTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{ payload?: MarketPoint }>
}) {
	if (!active || !payload?.length) return null
	const point = payload[0]?.payload
	if (!point) return null

	return (
		<div className="border-soft bg-elevation-level2 rounded-lg border px-2.5 py-1.5 text-xs shadow-sm">
			<p className="text-fg-secondary text-[11px]">{point.label}</p>
			<p className="text-fg font-semibold tabular-nums">
				{(31000 + point.value * 4).toLocaleString()}
			</p>
		</div>
	)
}

export function USMarketsOverviewCard() {
	const [period, setPeriod] = React.useState("yearly")
	const [marketTab, setMarketTab] = React.useState("US")
	const gradientId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")

	return (
		<Card className="border-soft flex h-[460px] w-[460px] shrink-0 flex-col justify-between gap-0 p-5 shadow-none">
			{/* Header */}
			<div className="flex items-center justify-between gap-2">
				<div className="flex items-center gap-3">
					<span className="bg-fill2 text-fg-secondary flex size-7 shrink-0 items-center justify-center rounded-lg">
						<DollarSign className="size-4" />
					</span>
					<span className="text-fg text-base leading-6 font-semibold">
						US Markets Overview
					</span>
				</div>

				<div className="flex items-center gap-2">
					<Select value={period} onValueChange={setPeriod}>
						<SelectTrigger
							size="sm"
							aria-label="Market timeframe"
							className="h-8 w-auto gap-1.5 rounded-lg px-3 text-sm">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="yearly">Yearly</SelectItem>
							<SelectItem value="monthly">Monthly</SelectItem>
							<SelectItem value="weekly">Weekly</SelectItem>
						</SelectContent>
					</Select>
					<CompactButton
						variant="ghost"
						color="neutral"
						size="sm"
						aria-label="More market options">
						<MoreHorizontal />
					</CompactButton>
				</div>
			</div>

			{/* Underline Tabs */}
			<Tabs value={marketTab} onValueChange={setMarketTab} className="mt-4">
				<TabsList
					variant="open"
					width="full"
					className="border-soft h-10 justify-between gap-2">
					{US_MARKET_TABS.map((item) => (
						<TabsTrigger
							key={item}
							value={item}
							className="h-10 px-2 text-sm font-medium">
							{item}
						</TabsTrigger>
					))}
				</TabsList>
			</Tabs>

			{/* Real Recharts Intraday Market Area Chart */}
			<ChartContainer
				config={US_MARKET_CHART_CONFIG}
				initialDimension={{ width: 420, height: 124 }}
				className="[&_.recharts-cartesian-axis-tick_text]:fill-fg-secondary mt-5 aspect-auto h-[124px] w-full">
				<AreaChart
					accessibilityLayer
					data={US_MARKET_SERIES}
					margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
					<defs>
						<linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
							<stop
								offset="0%"
								stopColor="var(--color-fg-tertiary)"
								stopOpacity={0.42}
							/>
							<stop
								offset="100%"
								stopColor="var(--color-fg-tertiary)"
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
						tick={false}
						tickLine={false}
						height={1}
						axisLine={{ stroke: "var(--color-fg)", strokeWidth: 1 }}
					/>
					<YAxis
						domain={[0, 100]}
						ticks={[0, 25, 50, 75, 100]}
						width={30}
						tickLine={false}
						axisLine={false}
						tickMargin={10}
						tickFormatter={(v) =>
							v === 100
								? "1D"
								: v === 75
									? "5D"
									: v === 50
										? "3M"
										: v === 25
											? "6M"
											: "1Y"
						}
						tick={{ fill: "var(--color-fg-secondary)", fontSize: 12 }}
					/>
					<ChartTooltip
						cursor={{ stroke: "var(--color-border)", strokeWidth: 1 }}
						content={<MarketTooltip />}
					/>
					<Area
						dataKey="value"
						type="linear"
						isAnimationActive={false}
						fill={`url(#${gradientId})`}
						stroke="var(--color-fg)"
						strokeWidth={1.15}
						activeDot={{
							r: 3.5,
							fill: "var(--color-elevation-level1)",
							stroke: "var(--color-fg)",
							strokeWidth: 1.5,
						}}
					/>
				</AreaChart>
			</ChartContainer>

			{/* Left-Aligned Indices Table */}
			<div className="mt-5 text-sm">
				<div className="bg-fill1 border-soft text-fg grid grid-cols-[1.35fr_1fr_0.95fr_0.75fr] border-y py-2 font-medium">
					<span>Index</span>
					<span>Price</span>
					<span>Change</span>
					<span>%Change</span>
				</div>
				<div>
					{US_MARKET_ROWS.map((row, idx) => (
						<div
							key={row.index}
							className={cn(
								"grid grid-cols-[1.35fr_1fr_0.95fr_0.75fr] items-center py-2.5 tabular-nums",
								idx < US_MARKET_ROWS.length - 1 &&
									"border-soft border-b border-dashed"
							)}>
							<span className="text-fg-secondary">{row.index}</span>
							<span className="text-fg">{row.price}</span>
							<span
								className={
									row.positive ? "text-success-text" : "text-error-text"
								}>
								{row.change}
							</span>
							<span
								className={
									row.positive ? "text-success-text" : "text-error-text"
								}>
								{row.percent}
							</span>
						</div>
					))}
				</div>
			</div>

			{/* Footer Actions */}
			<div className="mt-4 flex items-center justify-between">
				<Button
					variant="ghost"
					color="info"
					size="sm"
					className="h-auto px-0 py-0 text-sm font-medium">
					View Watchlist
				</Button>
				<Button
					variant="ghost"
					color="info"
					size="sm"
					className="h-auto gap-1.5 px-0 py-0 text-sm font-medium">
					View Market Data
					<ArrowRight className="size-4" />
				</Button>
			</div>
		</Card>
	)
}
