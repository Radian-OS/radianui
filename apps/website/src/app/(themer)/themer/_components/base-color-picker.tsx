"use client"

import { ThemerMobileLock } from "./themer-mobile-lock"
import { ThemerMobilePicker } from "./themer-mobile-picker"
import {
	ThemerDrawerContext,
	useThemerPickerPlacement,
} from "./themer-picker-placement"
import { getActiveThemerBrandPreset } from "@/lib/themer-brand-presets"
import { useThemerStore } from "@/lib/themer-store"
import * as React from "react"
import { Check, ChevronLeft, Info, Shuffle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip"
import { Button, IconButton } from "@/registry/ui/button"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { BaseColorValue } from "@/registry/base-colors"
import { PRIMARY_COLORS } from "@/registry/primary-colors"
import { converter, formatHex, parse } from "culori"

const toOklch = converter("oklch")

export function getAutoBaseColor(
	primaryColorValue?: string
): "warm-gray" | "neutral-gray" | "default" | "zinc" | "mauve" | "olive" {
	if (!primaryColorValue) return "default"

	let oklchColor: { h?: number; c?: number } | undefined

	if (primaryColorValue.startsWith("#")) {
		const parsed = parse(primaryColorValue)
		if (parsed) oklchColor = toOklch(parsed)
	} else {
		const preset = PRIMARY_COLORS.find((c) => c.value === primaryColorValue)
		if (preset) {
			const parsed = parse(preset.cssVars.light["--color-primary"])
			if (parsed) oklchColor = toOklch(parsed)
		}
	}

	if (!oklchColor) return "default"

	const chroma = oklchColor.c ?? 0
	const hue = oklchColor.h ?? 0

	// anything low chroma -> neutral gray
	if (chroma < 0.04) {
		return "neutral-gray"
	}

	const h = ((hue % 360) + 360) % 360

	// hue (0-60) -> warm gray
	if (h >= 0 && h <= 60) {
		return "warm-gray"
	}
	// hue (61-150) -> olive (yellow-green/green)
	if (h > 60 && h <= 150) {
		return "olive"
	}
	// hue (151-285) -> cool gray
	if (h > 150 && h <= 285) {
		return "default"
	}
	// hue (286-315) -> zinc (violet/purple)
	if (h > 285 && h <= 315) {
		return "zinc"
	}
	// hue (316-350) -> mauve (magenta/pink)
	if (h > 315 && h <= 350) {
		return "mauve"
	}
	// hue (351-360) -> warm gray
	return "warm-gray"
}

function resolvePrimaryHex(primaryColorValue?: string): string {
	if (!primaryColorValue) return "#623DF5"
	if (primaryColorValue.startsWith("#")) return primaryColorValue
	const preset = PRIMARY_COLORS.find((c) => c.value === primaryColorValue)
	if (preset) {
		return (
			formatHex(parse(preset.cssVars.light["--color-primary"])) || "#623DF5"
		)
	}
	return "#623DF5"
}

const SWATCH_MAP = {
	"google-neutral": ["#d4d4d8", "#a1a1aa", "#71717a", "#3f3f46", "#1E1F20"],
	"warm-gray": ["#d6d3d1", "#a8a29e", "#78716c", "#44403c", "#1c1917"],
	"neutral-gray": ["#d4d4d8", "#a1a1aa", "#71717a", "#3f3f46", "#18181b"],
	mauve: ["#e3d9e3", "#a994aa", "#7c677d", "#453746", "#1f1820"],
	zinc: ["#dfdde5", "#9f99ab", "#726c80", "#3f3b49", "#1c1a22"],
	olive: ["#e7e7df", "#aeafa0", "#868773", "#4d4e42", "#22231c"],
	default: ["#cbd5e1", "#94a3b8", "#64748b", "#334155", "#0f172a"],
} as const

interface BaseColorPickerProps {
	baseColor?: BaseColorValue
	primaryColor?: string
	onBaseColorChange: (value: BaseColorValue) => void
	trigger?: React.ReactNode
}

type BaseMode =
	| "auto"
	| "cool"
	| "neutral"
	| "warm"
	| "zinc"
	| "mauve"
	| "olive"

const MODE_TO_BASE: Record<Exclude<BaseMode, "auto">, BaseColorValue> = {
	cool: "default",
	neutral: "neutral-gray",
	warm: "warm-gray",
	zinc: "zinc",
	mauve: "mauve",
	olive: "olive",
}

const BASE_TO_MODE: Record<BaseColorValue, Exclude<BaseMode, "auto">> = {
	default: "cool",
	"neutral-gray": "neutral",
	"google-neutral": "neutral",
	"warm-gray": "warm",
	mauve: "mauve",
	zinc: "zinc",
	olive: "olive",
}

export default function BaseColorPicker({
	baseColor = "default",
	primaryColor,
	onBaseColorChange,
	trigger: customTrigger,
}: BaseColorPickerProps) {
	const inDrawer = React.useContext(ThemerDrawerContext)
	const placement = useThemerPickerPlacement("start", 16)
	const [open, setOpen] = React.useState(false)

	const autoColor = getAutoBaseColor(primaryColor)
	const [mode, setMode] = React.useState<BaseMode>(() =>
		baseColor === autoColor ? "auto" : (BASE_TO_MODE[baseColor] ?? "cool")
	)
	const [prevBase, setPrevBase] = React.useState(baseColor)

	if (baseColor !== prevBase) {
		setPrevBase(baseColor)
		setMode(
			baseColor === autoColor ? "auto" : (BASE_TO_MODE[baseColor] ?? "cool")
		)
	}

	const onBaseColorChangeRef = React.useRef(onBaseColorChange)
	onBaseColorChangeRef.current = onBaseColorChange

	// When primaryColor changes and in auto mode, update base color unless locked
	React.useEffect(() => {
		if (mode !== "auto" || autoColor === baseColor) return
		const state = useThemerStore.getState()
		if (state.locked.baseColor) {
			setMode(BASE_TO_MODE[baseColor] ?? "cool")
			return
		}
		if (!getActiveThemerBrandPreset(state.params, true)) {
			onBaseColorChangeRef.current(autoColor)
		}
	}, [autoColor, mode, baseColor])

	const handleSelect = (selectedMode: BaseMode) => {
		const nextBase =
			selectedMode === "auto" ? autoColor : MODE_TO_BASE[selectedMode]
		setMode(selectedMode)
		setPrevBase(nextBase)
		onBaseColorChange(nextBase)
	}

	const handleShuffle = () => {
		const modes: BaseMode[] = [
			"auto",
			"cool",
			"neutral",
			"warm",
			"zinc",
			"mauve",
			"olive",
		]
		const currentIdx = modes.indexOf(mode)
		const nextMode = modes[(currentIdx + 1) % modes.length]
		handleSelect(nextMode)
	}

	const displayName =
		baseColor === "google-neutral"
			? "Google Neutral"
			: baseColor === "warm-gray"
				? "Warm Grey"
				: baseColor === "neutral-gray"
					? "Neutral Grey"
					: baseColor === "zinc"
						? "Zinc"
						: baseColor === "mauve"
							? "Mauve"
							: baseColor === "olive"
								? "Olive"
								: "Cool Grey"

	const currentSwatches = SWATCH_MAP[baseColor] || SWATCH_MAP.default

	const primaryHex = resolvePrimaryHex(primaryColor)

	// Tinted dots for Auto matching primary hue
	const autoDots: [string, string, string] = [
		`color-mix(in srgb, ${primaryHex} 18%, #334155)`,
		`color-mix(in srgb, ${primaryHex} 18%, #64748b)`,
		`color-mix(in srgb, ${primaryHex} 18%, #94a3b8)`,
	]

	const options = [
		{
			id: "auto" as const,
			label: "Auto",
			dots: autoDots,
			badge: "Recommended",
			isSelected: mode === "auto",
			onSelect: () => handleSelect("auto"),
		},
		{
			id: "cool" as const,
			label: "Cool",
			dots: ["#334155", "#64748b", "#94a3b8"] as [string, string, string],
			isSelected: mode === "cool",
			onSelect: () => handleSelect("cool"),
		},
		{
			id: "neutral" as const,
			label: "Neutral",
			dots: ["#27272a", "#52525b", "#a1a1aa"] as [string, string, string],
			isSelected: mode === "neutral",
			onSelect: () => handleSelect("neutral"),
		},
		{
			id: "warm" as const,
			label: "Warm",
			dots: ["#292524", "#57534e", "#a8a29e"] as [string, string, string],
			isSelected: mode === "warm",
			onSelect: () => handleSelect("warm"),
		},
		{
			id: "zinc" as const,
			label: "Zinc",
			dots: ["#3f3b49", "#726c80", "#9f99ab"] as [string, string, string],
			isSelected: mode === "zinc",
			onSelect: () => handleSelect("zinc"),
		},
		{
			id: "mauve" as const,
			label: "Mauve",
			dots: ["#453746", "#7c677d", "#a994aa"] as [string, string, string],
			isSelected: mode === "mauve",
			onSelect: () => handleSelect("mauve"),
		},
		{
			id: "olive" as const,
			label: "Olive",
			dots: ["#4d4e42", "#868773", "#aeafa0"] as [string, string, string],
			isSelected: mode === "olive",
			onSelect: () => handleSelect("olive"),
		},
	]

	const trigger = customTrigger ?? (
		<button
			type="button"
			className="bg-fill2 hover:bg-fill3/60 focus-visible:ring-primary flex w-full cursor-pointer flex-col gap-3 rounded-lg p-2.5 text-left transition-colors outline-none select-none focus-visible:ring-2">
			<div className="flex w-full justify-between text-xs">
				<span className="text-fg font-medium">{displayName}</span>
				<div className="flex items-center gap-1.5">
					<span className="text-fg-tertiary font-normal">
						{mode === "auto" ? "Tinted by primary" : "Manual preset"}
					</span>
					<Tooltip>
						<TooltipTrigger asChild>
							<span
								onClick={(e) => e.stopPropagation()}
								className="text-fg-tertiary hover:text-fg cursor-help p-0.5 transition-colors">
								<Info className="size-3.5" />
							</span>
						</TooltipTrigger>
						<TooltipContent withArrow>Change neutral base color</TooltipContent>
					</Tooltip>
				</div>
			</div>
			<div className="flex h-4 w-full gap-0.5 overflow-hidden rounded-sm">
				{currentSwatches.map((color, idx) => (
					<div
						key={idx}
						className="flex-1 transition-colors duration-200"
						style={{ backgroundColor: color }}
					/>
				))}
			</div>
		</button>
	)
	const presets = (
		<>
			{/* Header */}
			<div
				className={cn(
					"flex items-center justify-between",
					inDrawer ? "touch-none" : "px-1 py-1.5"
				)}>
				{inDrawer ? (
					<div className="flex items-center gap-2">
						<IconButton
							size="md"
							variant="ghost"
							color="neutral"
							aria-label="Back to neutral base"
							onClick={() => setOpen(false)}>
							<ChevronLeft />
						</IconButton>
						<h2 className="text-fg text-base font-medium">Preset</h2>
						<p className="sr-only">Choose a neutral base color.</p>
					</div>
				) : (
					<span className="text-fg-secondary text-[13px] font-medium">
						Preset
					</span>
				)}
				<div className="flex items-center gap-1">
					{inDrawer && <ThemerMobileLock />}
					<Tooltip>
						<TooltipTrigger asChild>
							<IconButton
								size={inDrawer ? "md" : "xs"}
								variant="ghost"
								color="neutral"
								className={
									inDrawer
										? "text-fg-secondary"
										: "text-fg-tertiary size-6 p-1 [&>svg]:size-4"
								}
								aria-label="Preset information">
								<Info className="size-4" />
							</IconButton>
						</TooltipTrigger>
						<TooltipContent withArrow>
							Neutral base colors define the surface, border, and text scale
						</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<IconButton
								size={inDrawer ? "md" : "xs"}
								variant="ghost"
								color="neutral"
								onClick={handleShuffle}
								className={
									inDrawer
										? "text-fg-secondary"
										: "text-fg-tertiary size-6 p-1 [&>svg]:size-4"
								}
								aria-label="Cycle preset">
								<Shuffle className="size-4" />
							</IconButton>
						</TooltipTrigger>
						<TooltipContent withArrow>Cycle preset</TooltipContent>
					</Tooltip>
				</div>
			</div>

			{/* Preset list */}
			<div className="flex flex-col gap-0.5">
				{options.map((opt) => (
					<button
						key={opt.id}
						type="button"
						onClick={opt.onSelect}
						aria-pressed={opt.isSelected}
						className={cn(
							"hover:bg-fill2 flex w-full items-center justify-between rounded-lg px-2 py-2 text-left transition-colors",
							inDrawer && "min-h-10"
						)}>
						<div className="flex items-center gap-2.5">
							<div className="flex shrink-0 items-center -space-x-1.5">
								{opt.dots.map((c, i) => (
									<div
										key={i}
										className="size-3.5 rounded-full shadow-2xs"
										style={{ backgroundColor: c }}
									/>
								))}
							</div>
							<span className="text-fg text-xs font-medium">{opt.label}</span>
						</div>
						<div className="flex items-center gap-2">
							{opt.badge && (
								<Badge
									size="sm"
									color="neutral"
									variant="soft"
									className="h-4.5 px-1.5 py-0 text-[10px] font-medium">
									{opt.badge}
								</Badge>
							)}
							{opt.isSelected && <Check className="text-fg size-4 shrink-0" />}
						</div>
					</button>
				))}
			</div>

			{inDrawer && <div className="border-soft-alpha -mx-3 mt-2 border-t" />}
			<Button
				variant="outline"
				size="sm"
				color="neutral"
				disabled={inDrawer}
				className={cn(
					"w-full text-xs font-medium",
					inDrawer ? "mt-3" : "mt-2"
				)}>
				Custom
			</Button>
		</>
	)

	if (inDrawer) {
		return (
			<ThemerMobilePicker
				trigger={trigger}
				open={open}
				onOpenChange={setOpen}
				label="Neutral base preset"
				className="min-h-0 outline-none">
				<ScrollArea
					type="auto"
					className="min-h-0 [&>[data-slot=scroll-area-viewport]]:max-h-[calc(85dvh-28px)]">
					<div className="px-3 pb-[max(12px,env(safe-area-inset-bottom))]">
						{presets}
					</div>
				</ScrollArea>
			</ThemerMobilePicker>
		)
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>{trigger}</PopoverTrigger>
			<PopoverContent
				{...placement}
				collisionPadding={16}
				onOpenAutoFocus={(e) => e.preventDefault()}
				className="w-[280px] rounded-lg px-2.5 py-1.5 shadow-sm select-none">
				{presets}
			</PopoverContent>
		</Popover>
	)
}
