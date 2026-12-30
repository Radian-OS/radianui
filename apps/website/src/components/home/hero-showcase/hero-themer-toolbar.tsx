"use client"

import * as React from "react"
import {
	AlignJustify,
	ChevronDown,
	ChevronRight,
	Contrast,
	Palette,
	Plus,
	RotateCcw,
} from "lucide-react"
import BaseColorPicker from "@/app/(themer)/themer/_components/base-color-picker"
import { ColorPickerPopover } from "@/app/(themer)/themer/_components/color-schemes-picker"
import CornerPicker from "@/app/(themer)/themer/_components/corner-picker"
import DensityPicker from "@/app/(themer)/themer/_components/density-picker"
import { FontList } from "@/app/(themer)/themer/_components/font-picker"
import {
	HeroiconsIcon,
	HugeIcon,
	LucideIcon,
	PhosphorIcon,
	TablerIcon,
} from "@/app/(themer)/themer/_components/icons"
import IconLibraryPicker from "@/app/(themer)/themer/_components/icons-library-picker"
import PresetPicker, {
	THEMER_PRESET_GROUPS,
} from "@/app/(themer)/themer/_components/preset-picker"
import { ThemerPickerPlacementContext } from "@/app/(themer)/themer/_components/themer-picker-placement"
import { getActiveThemerBrandPreset } from "@/lib/themer-brand-presets"
import { type BrandPreset } from "@/lib/themer-brand-presets-data"
import { useThemerStore } from "@/lib/themer-store"
import { cn } from "@/lib/utils"
import type { BaseColorValue } from "@/registry/base-colors"
import { DENSITIES } from "@/registry/density"
import { FONTS } from "@/registry/fonts"
import type { IconLibrary } from "@/registry/icon/icon-libraries"
import { PRIMARY_COLORS } from "@/registry/primary-colors"
import { RADIUS } from "@/registry/radius"
import { Button } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip"

const QUICK_PRIMARY_COLORS = [
	{ value: "red", label: "Red", color: "var(--color-red)" },
	{ value: "amber", label: "Amber", color: "var(--color-amber)" },
	{ value: "green", label: "Green", color: "var(--color-green)" },
	{
		value: "light-blue",
		label: "Light Blue",
		color: "var(--color-light-blue)",
	},
	{ value: "teal", label: "Teal", color: "var(--color-teal)" },
	{
		value: "violet-blue",
		label: "Violet Blue",
		color: "var(--color-violet-blue)",
	},
	{ value: "rose", label: "Rose", color: "var(--color-rose)" },
	{ value: "neutral", label: "Neutral", color: "var(--color-fg)" },
] as const

const BASE_LABELS: Record<BaseColorValue, string> = {
	default: "Cool",
	"neutral-gray": "Neutral",
	"google-neutral": "Neutral",
	"warm-gray": "Warm",
	zinc: "Zinc",
	mauve: "Mauve",
	olive: "Olive",
}

const ICON_LIBRARY_META: Record<
	IconLibrary,
	{ label: string; Icon: React.ComponentType }
> = {
	lucide: { label: "Lucide", Icon: LucideIcon },
	hugeicons: { label: "Hugeicons", Icon: HugeIcon },
	phosphor: { label: "Phosphor", Icon: PhosphorIcon },
	tabler: { label: "Tabler", Icon: TablerIcon },
	heroicons: { label: "Heroicons", Icon: HeroiconsIcon },
}

const ALL_THEMER_PRESETS = THEMER_PRESET_GROUPS.flatMap(({ presets }) => [
	...presets,
])

const TOOLBAR_PLACEMENT = {
	side: "bottom",
	sideOffset: 14,
	collisionPadding: 12,
	avoidCollisions: false,
} as const

const TOOLBAR_TRIGGER_CLASS =
	"text-fg hover:bg-fill2 h-9 gap-2 rounded-full px-3 text-sm font-normal whitespace-nowrap transition-colors"

const MOBILE_PILL_TRIGGER_CLASS =
	"border-border bg-elevation-level1 hover:bg-fill2 text-fg h-10 shrink-0 gap-2 rounded-full border px-3.5 text-sm font-normal whitespace-nowrap shadow-none transition-colors"

function CornerArcIcon() {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 16 16"
			fill="none"
			aria-hidden="true"
			className="text-fg-secondary size-4 shrink-0">
			<path
				d="M3.5 12.5V8C3.5 5.51472 5.51472 3.5 8 3.5H12.5"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</svg>
	)
}

function ToolbarColorPopover({
	value,
	onChange,
	children,
}: {
	value: string
	onChange: (value: string) => void
	children: React.ReactElement
}) {
	const [open, setOpen] = React.useState(false)
	return (
		<ColorPickerPopover
			value={value}
			onChange={onChange}
			open={open}
			onOpenChange={setOpen}
			prefix="primary">
			{children}
		</ColorPickerPopover>
	)
}

function ToolbarFontPicker({
	headingFont,
	bodyFont,
	headingFontName,
	bodyFontName,
	triggerClassName,
	onHeadingChange,
	onBodyChange,
}: {
	headingFont: string
	bodyFont: string
	headingFontName: string
	bodyFontName: string
	triggerClassName: string
	onHeadingChange: (value: string) => void
	onBodyChange: (value: string) => void
}) {
	const [open, setOpen] = React.useState(false)
	const [activeFontSlot, setActiveFontSlot] = React.useState<
		"heading" | "body" | null
	>(null)

	return (
		<Popover
			open={open}
			onOpenChange={(nextOpen) => {
				setOpen(nextOpen)
				if (!nextOpen) setActiveFontSlot(null)
			}}>
			<PopoverTrigger asChild>
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className={triggerClassName}>
					<span className="text-fg-secondary text-sm font-normal">Aa</span>
					<span className="max-w-[136px] truncate">{bodyFontName}</span>
					<ChevronDown className="text-fg-secondary size-3.5" />
				</Button>
			</PopoverTrigger>
			<PopoverContent
				side="bottom"
				align="start"
				sideOffset={14}
				collisionPadding={12}
				avoidCollisions={false}
				onOpenAutoFocus={(e) => e.preventDefault()}
				className="pointer-events-none flex w-auto max-w-[calc(100vw-1.5rem)] flex-col items-start gap-2 border-none bg-transparent p-0 shadow-none sm:flex-row">
				<div className="bg-elevation-level2 border-border pointer-events-auto flex w-[260px] shrink-0 flex-col gap-0.5 rounded-lg border p-1.5 shadow-sm select-none">
					<div className="text-fg-tertiary px-2 py-1.5 text-xs font-medium">
						Font
					</div>
					{(
						[
							{
								slot: "heading",
								label: "Header",
								fontName: headingFontName,
							},
							{
								slot: "body",
								label: "Body",
								fontName: bodyFontName,
							},
						] as const
					).map((item) => {
						const active = activeFontSlot === item.slot
						return (
							<button
								key={item.slot}
								type="button"
								onMouseEnter={() => setActiveFontSlot(item.slot)}
								onFocus={() => setActiveFontSlot(item.slot)}
								onClick={() => setActiveFontSlot(item.slot)}
								className={cn(
									"text-fg hover:bg-fill1-alpha flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors outline-none",
									active && "bg-fill1-alpha"
								)}>
								<span>{item.label}</span>
								<span className="text-fg-tertiary flex items-center gap-1.5 text-xs">
									<span className="max-w-[120px] truncate">
										{item.fontName}
									</span>
									<ChevronRight className="size-3.5 shrink-0" />
								</span>
							</button>
						)
					})}
				</div>

				{activeFontSlot && (
					<div className="bg-popover border-border pointer-events-auto w-[300px] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-lg border shadow-sm">
						<FontList
							key={activeFontSlot}
							label={activeFontSlot === "heading" ? "Heading" : "Body"}
							value={activeFontSlot === "heading" ? headingFont : bodyFont}
							onValueChange={(val) => {
								if (activeFontSlot === "heading") {
									onHeadingChange(val)
								} else {
									onBodyChange(val)
								}
							}}
						/>
					</div>
				)}
			</PopoverContent>
		</Popover>
	)
}

export function HeroThemerToolbar({
	activeTheme,
	customized,
	onCustomize,
	onSelectTheme,
	onReset,
}: {
	activeTheme: BrandPreset
	customized: boolean
	onCustomize: (source?: "primary" | "base" | "other") => void
	onSelectTheme: (id: BrandPreset) => void
	onReset: () => void
}) {
	const params = useThemerStore((s) => s.params)
	const setParams = useThemerStore((s) => s.setParams)

	const isDefaultRadian = !customized && activeTheme === "radian"
	const primaryColor = isDefaultRadian ? "neutral" : params.primaryColor
	// Keep baseColor aligned with neutral's auto base on untouched Radian Default so BaseColorPicker doesn't mutate on mount.
	const baseColor: BaseColorValue = isDefaultRadian
		? "neutral-gray"
		: params.baseColor
	const isQuickPrimary = QUICK_PRIMARY_COLORS.some(
		(c) => c.value === primaryColor
	)

	const selectPrimary = (value: string) => {
		onCustomize("primary")
		setParams({ primaryColor: value })
	}

	const primaryPreset = PRIMARY_COLORS.find((c) => c.value === primaryColor)
	const primaryColorLabel = primaryPreset
		? primaryPreset.name
		: primaryColor.startsWith("#")
			? primaryColor.toUpperCase()
			: "Custom"
	const primaryColorDot =
		primaryColor === "neutral"
			? "var(--color-fg)"
			: primaryPreset
				? `var(--color-${primaryColor})`
				: primaryColor

	const baseLabel = BASE_LABELS[baseColor] ?? "Cool"
	const activePresetId = customized
		? getActiveThemerBrandPreset(params)
		: activeTheme
	const activePreset = activePresetId
		? ALL_THEMER_PRESETS.find((preset) => preset.value === activePresetId)
		: undefined
	const themeLabel = activePreset
		? activePreset.value === "radian"
			? "Default"
			: activePreset.title
		: "Custom"

	const selectedHeadingFont =
		FONTS.find((f) => f.value === params.headingFont) ??
		FONTS.find((f) => f.value === "geist") ??
		FONTS[0]
	const selectedBodyFont =
		FONTS.find((f) => f.value === params.bodyFont) ??
		FONTS.find((f) => f.value === "inter") ??
		FONTS[0]

	const isRadiusPreset =
		params.radius === params.controlRadius &&
		RADIUS.some((r) => r.value === params.radius)
	const radiusLabel = isRadiusPreset
		? (RADIUS.find((r) => r.value === params.radius)?.name ?? "Default")
		: "Advanced"

	const selectedDensity =
		DENSITIES.find((d) => d.value === params.density) ??
		DENSITIES.find((d) => d.value === "default") ??
		DENSITIES[0]

	const activeIconMeta =
		ICON_LIBRARY_META[params.iconLibrary] ?? ICON_LIBRARY_META.lucide
	const ActiveIcon = activeIconMeta.Icon

	const renderSwatches = () => (
		<div className="flex items-center gap-2">
			{QUICK_PRIMARY_COLORS.map((swatch) => {
				const active = primaryColor === swatch.value
				return (
					<Tooltip key={swatch.value}>
						<TooltipTrigger asChild>
							<button
								type="button"
								aria-label={`Set primary color to ${swatch.label}`}
								onClick={() => selectPrimary(swatch.value)}
								className="size-[18px] shrink-0 cursor-pointer rounded-full transition-transform hover:scale-110 focus-visible:outline-none"
								style={{
									backgroundColor: swatch.color,
									boxShadow: active
										? `0 0 0 2px var(--color-elevation-level1), 0 0 0 4px ${swatch.color}`
										: undefined,
								}}
							/>
						</TooltipTrigger>
						<TooltipContent withArrow>{swatch.label}</TooltipContent>
					</Tooltip>
				)
			})}

			<ToolbarColorPopover value={primaryColor} onChange={selectPrimary}>
				<button
					type="button"
					aria-label="More primary colors"
					className={cn(
						"bg-fill3 text-fg-secondary hover:bg-fill4 hover:text-fg ml-0.5 flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none",
						!isQuickPrimary &&
							"ring-primary ring-offset-elevation-level1 ring-2 ring-offset-2"
					)}>
					<Plus className="size-3" />
				</button>
			</ToolbarColorPopover>
		</div>
	)

	const renderBasePicker = (triggerClassName: string, showPrefix = true) => (
		<BaseColorPicker
			baseColor={baseColor}
			primaryColor={primaryColor}
			onBaseColorChange={(val) => {
				onCustomize("base")
				setParams({ baseColor: val })
			}}
			trigger={
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className={triggerClassName}>
					<Contrast className="text-fg-secondary size-4" />
					<span>{showPrefix ? `Base: ${baseLabel}` : baseLabel}</span>
					<ChevronDown className="text-fg-secondary size-3.5" />
				</Button>
			}
		/>
	)

	const renderThemePicker = (triggerClassName: string) => (
		<PresetPicker
			value={activePresetId}
			onValueChange={onSelectTheme}
			trigger={
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className={triggerClassName}>
					<span className="text-fg-secondary flex size-4 shrink-0 items-center justify-center [&>img]:size-4 [&>span]:size-4 [&>svg]:size-4">
						{activePreset ? activePreset.icon : <Palette className="size-4" />}
					</span>
					<span>{themeLabel}</span>
					<ChevronDown className="text-fg-secondary size-3.5" />
				</Button>
			}
		/>
	)

	const renderFontPicker = (triggerClassName: string) => (
		<ToolbarFontPicker
			headingFont={params.headingFont}
			bodyFont={params.bodyFont}
			headingFontName={selectedHeadingFont.name}
			bodyFontName={selectedBodyFont.name}
			triggerClassName={triggerClassName}
			onHeadingChange={(val) => {
				onCustomize()
				setParams({ headingFont: val })
			}}
			onBodyChange={(val) => {
				onCustomize()
				setParams({ bodyFont: val })
			}}
		/>
	)

	const renderCornerPicker = (triggerClassName: string) => (
		<CornerPicker
			onChange={onCustomize}
			trigger={
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className={triggerClassName}>
					<CornerArcIcon />
					<span>{radiusLabel}</span>
					<ChevronDown className="text-fg-secondary size-3.5" />
				</Button>
			}
		/>
	)

	const renderDensityPicker = (triggerClassName: string) => (
		<DensityPicker
			value={params.density}
			onValueChange={(val) => {
				onCustomize()
				setParams({ density: val })
			}}
			trigger={
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className={triggerClassName}>
					<AlignJustify className="text-fg-secondary size-4" />
					<span>{selectedDensity.name}</span>
					<ChevronDown className="text-fg-secondary size-3.5" />
				</Button>
			}
		/>
	)

	const renderIconPicker = (triggerClassName: string) => (
		<IconLibraryPicker
			value={params.iconLibrary}
			onValueChange={(val) => {
				onCustomize()
				setParams({ iconLibrary: val })
			}}
			trigger={
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className={triggerClassName}>
					<span className="text-fg-secondary flex size-4 shrink-0 items-center justify-center [&>svg]:size-4">
						<ActiveIcon />
					</span>
					<span>{activeIconMeta.label}</span>
					<ChevronDown className="text-fg-secondary size-3.5" />
				</Button>
			}
		/>
	)

	const renderResetButton = (className?: string) => (
		<Tooltip>
			<TooltipTrigger asChild>
				<button
					type="button"
					aria-label="Reset theme"
					onClick={onReset}
					className={cn(
						"text-fg-secondary hover:bg-fill2 hover:text-fg flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none",
						className
					)}>
					<RotateCcw className="size-4" />
				</button>
			</TooltipTrigger>
			<TooltipContent withArrow>Reset theme</TooltipContent>
		</Tooltip>
	)

	return (
		<ThemerPickerPlacementContext.Provider value={TOOLBAR_PLACEMENT}>
			<div className="flex justify-center px-4 pb-5 md:px-5">
				{/* Desktop: Single-Row Pill Toolbar */}
				<div
					role="toolbar"
					aria-label="Theme customization toolbar"
					className="border-border bg-elevation-level1 no-scrollbar hidden h-[52px] max-w-full items-center gap-0.5 overflow-x-auto rounded-full border px-4 shadow-sm xl:inline-flex">
					{renderSwatches()}

					<span
						aria-hidden="true"
						className="bg-border mx-3 h-5 w-px shrink-0"
					/>

					<div className="flex items-center gap-1">
						{renderBasePicker(TOOLBAR_TRIGGER_CLASS)}
						{renderThemePicker(TOOLBAR_TRIGGER_CLASS)}
					</div>

					<span
						aria-hidden="true"
						className="bg-border mx-3 h-5 w-px shrink-0"
					/>

					<div className="flex items-center gap-1">
						{renderFontPicker(TOOLBAR_TRIGGER_CLASS)}
						{renderCornerPicker(TOOLBAR_TRIGGER_CLASS)}
						{renderDensityPicker(TOOLBAR_TRIGGER_CLASS)}
						{renderIconPicker(TOOLBAR_TRIGGER_CLASS)}
					</div>

					<span
						aria-hidden="true"
						className="bg-border mx-3 h-5 w-px shrink-0"
					/>

					{renderResetButton()}
				</div>

				{/* Tablet: Two-Row Card Toolbar */}
				<div
					role="toolbar"
					aria-label="Theme customization toolbar"
					className="border-border bg-elevation-level1 hidden w-full max-w-[740px] flex-col overflow-hidden rounded-2xl border shadow-sm md:flex xl:hidden">
					<div className="border-border flex items-center justify-between gap-4 border-b px-4 py-2.5">
						{renderSwatches()}
						<div className="flex items-center gap-1">
							{renderThemePicker(TOOLBAR_TRIGGER_CLASS)}
							{renderResetButton()}
						</div>
					</div>
					<div className="flex items-center justify-between gap-1 px-2 py-2">
						{renderBasePicker(TOOLBAR_TRIGGER_CLASS)}
						{renderFontPicker(TOOLBAR_TRIGGER_CLASS)}
						{renderCornerPicker(TOOLBAR_TRIGGER_CLASS)}
						{renderDensityPicker(TOOLBAR_TRIGGER_CLASS)}
						{renderIconPicker(TOOLBAR_TRIGGER_CLASS)}
					</div>
				</div>

				{/* Phone: Horizontally Scrollable Pill Options + Pinned Reset */}
				<div
					role="toolbar"
					aria-label="Theme customization toolbar"
					className="flex w-full items-center gap-2 md:hidden">
					<div className="relative min-w-0 flex-1">
						<div className="no-scrollbar flex items-center gap-2 overflow-x-auto pr-5">
							<ToolbarColorPopover
								value={primaryColor}
								onChange={selectPrimary}>
								<Button
									variant="ghost"
									color="neutral"
									size="sm"
									className={MOBILE_PILL_TRIGGER_CLASS}>
									<span
										aria-hidden="true"
										className="size-4 shrink-0 rounded-full"
										style={{ backgroundColor: primaryColorDot }}
									/>
									<span>{primaryColorLabel}</span>
									<ChevronDown className="text-fg-secondary size-3.5" />
								</Button>
							</ToolbarColorPopover>

							{renderBasePicker(MOBILE_PILL_TRIGGER_CLASS, false)}
							{renderThemePicker(MOBILE_PILL_TRIGGER_CLASS)}
							{renderFontPicker(MOBILE_PILL_TRIGGER_CLASS)}
							{renderCornerPicker(MOBILE_PILL_TRIGGER_CLASS)}
							{renderDensityPicker(MOBILE_PILL_TRIGGER_CLASS)}
							{renderIconPicker(MOBILE_PILL_TRIGGER_CLASS)}
						</div>
						<div
							aria-hidden="true"
							className="from-bg pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l to-transparent"
						/>
					</div>

					{renderResetButton(
						"border-border bg-elevation-level1 size-10 border"
					)}
				</div>
			</div>
		</ThemerPickerPlacementContext.Provider>
	)
}
