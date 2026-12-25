"use client"

import * as React from "react"
import {
	AlignJustify,
	ChevronDown,
	ChevronRight,
	Contrast,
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
import { ThemerPickerPlacementContext } from "@/app/(themer)/themer/_components/themer-picker-placement"
import { type BrandPreset } from "@/lib/themer-brand-presets-data"
import { useThemerStore } from "@/lib/themer-store"
import { cn } from "@/lib/utils"
import type { BaseColorValue } from "@/registry/base-colors"
import { DENSITIES } from "@/registry/density"
import { FONTS } from "@/registry/fonts"
import type { IconLibrary } from "@/registry/icon/icon-libraries"
import { RADIUS } from "@/registry/radius"
import { Button } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip"

const QUICK_PRIMARY_COLORS = [
	{ value: "red", color: "var(--color-red)" },
	{ value: "amber", color: "var(--color-amber)" },
	{ value: "green", color: "var(--color-green)" },
	{ value: "light-blue", color: "var(--color-light-blue)" },
	{ value: "teal", color: "var(--color-teal)" },
	{ value: "violet-blue", color: "var(--color-violet-blue)" },
	{ value: "rose", color: "var(--color-rose)" },
	{ value: "neutral", color: "var(--color-fg)" },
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

const TOOLBAR_PLACEMENT = {
	side: "bottom",
	sideOffset: 14,
	collisionPadding: 12,
	avoidCollisions: false,
} as const

const TOOLBAR_TRIGGER_CLASS =
	"text-fg hover:bg-fill2 h-9 gap-2 rounded-full px-3 text-sm font-normal whitespace-nowrap transition-colors"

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

export function HeroThemerToolbar({
	activeTheme,
	customized,
	onCustomize,
	onReset,
}: {
	activeTheme: BrandPreset
	customized: boolean
	onCustomize: (source?: "primary" | "base" | "other") => void
	onReset: () => void
}) {
	const params = useThemerStore((s) => s.params)
	const setParams = useThemerStore((s) => s.setParams)
	const [colorOpen, setColorOpen] = React.useState(false)
	const [fontOpen, setFontOpen] = React.useState(false)
	const [activeFontSlot, setActiveFontSlot] = React.useState<
		"heading" | "body" | null
	>(null)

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

	const baseLabel = BASE_LABELS[baseColor] ?? "Cool"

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

	return (
		<ThemerPickerPlacementContext.Provider value={TOOLBAR_PLACEMENT}>
			<div className="flex justify-center px-5 pb-5">
				<div
					role="toolbar"
					aria-label="Theme customization toolbar"
					className="border-border bg-elevation-level1 no-scrollbar inline-flex h-[52px] max-w-full items-center gap-0.5 overflow-x-auto rounded-full border px-4 shadow-sm">
					<div className="flex items-center gap-2">
						{QUICK_PRIMARY_COLORS.map((swatch) => {
							const active = primaryColor === swatch.value
							return (
								<button
									key={swatch.value}
									type="button"
									aria-label={`Set primary color to ${swatch.value}`}
									onClick={() => selectPrimary(swatch.value)}
									className="size-[18px] shrink-0 cursor-pointer rounded-full transition-transform hover:scale-110 focus-visible:outline-none"
									style={{
										backgroundColor: swatch.color,
										boxShadow: active
											? `0 0 0 2px var(--color-elevation-level1), 0 0 0 4px ${swatch.color}`
											: undefined,
									}}
								/>
							)
						})}

						<ColorPickerPopover
							value={primaryColor}
							onChange={selectPrimary}
							open={colorOpen}
							onOpenChange={setColorOpen}
							prefix="primary">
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
						</ColorPickerPopover>
					</div>

					<span
						aria-hidden="true"
						className="bg-border mx-3 h-5 w-px shrink-0"
					/>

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
								className={TOOLBAR_TRIGGER_CLASS}>
								<Contrast className="text-fg-secondary size-4" />
								<span>Base: {baseLabel}</span>
								<ChevronDown className="text-fg-secondary size-3.5" />
							</Button>
						}
					/>

					<span
						aria-hidden="true"
						className="bg-border mx-3 h-5 w-px shrink-0"
					/>

					<div className="flex items-center gap-1">
						<Popover
							open={fontOpen}
							onOpenChange={(open) => {
								setFontOpen(open)
								if (!open) setActiveFontSlot(null)
							}}>
							<PopoverTrigger asChild>
								<Button
									variant="ghost"
									color="neutral"
									size="sm"
									className={TOOLBAR_TRIGGER_CLASS}>
									<span className="text-fg-secondary text-sm font-normal">
										Aa
									</span>
									<span className="max-w-[136px] truncate">
										{selectedBodyFont.name}
									</span>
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
								className="pointer-events-none flex w-auto max-w-[calc(100vw-1.5rem)] items-start gap-2 border-none bg-transparent p-0 shadow-none">
								<div className="bg-elevation-level2 border-border pointer-events-auto flex w-[260px] shrink-0 flex-col gap-0.5 rounded-lg border p-1.5 shadow-sm select-none">
									<div className="text-fg-tertiary px-2 py-1.5 text-xs font-medium">
										Font
									</div>
									{(
										[
											{
												slot: "heading",
												label: "Header",
												fontName: selectedHeadingFont.name,
											},
											{
												slot: "body",
												label: "Body",
												fontName: selectedBodyFont.name,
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
											value={
												activeFontSlot === "heading"
													? params.headingFont
													: params.bodyFont
											}
											onValueChange={(val) => {
												onCustomize()
												setParams(
													activeFontSlot === "heading"
														? { headingFont: val }
														: { bodyFont: val }
												)
											}}
										/>
									</div>
								)}
							</PopoverContent>
						</Popover>

						<CornerPicker
							onChange={onCustomize}
							trigger={
								<Button
									variant="ghost"
									color="neutral"
									size="sm"
									className={TOOLBAR_TRIGGER_CLASS}>
									<CornerArcIcon />
									<span>{radiusLabel}</span>
									<ChevronDown className="text-fg-secondary size-3.5" />
								</Button>
							}
						/>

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
									className={TOOLBAR_TRIGGER_CLASS}>
									<AlignJustify className="text-fg-secondary size-4" />
									<span>{selectedDensity.name}</span>
									<ChevronDown className="text-fg-secondary size-3.5" />
								</Button>
							}
						/>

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
									className={TOOLBAR_TRIGGER_CLASS}>
									<span className="text-fg-secondary flex size-4 shrink-0 items-center justify-center [&>svg]:size-4">
										<ActiveIcon />
									</span>
									<span>{activeIconMeta.label}</span>
									<ChevronDown className="text-fg-secondary size-3.5" />
								</Button>
							}
						/>
					</div>

					<span
						aria-hidden="true"
						className="bg-border mx-3 h-5 w-px shrink-0"
					/>

					<Tooltip>
						<TooltipTrigger asChild>
							<button
								type="button"
								aria-label="Reset theme"
								onClick={onReset}
								className="text-fg-secondary hover:bg-fill2 hover:text-fg flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none">
								<RotateCcw className="size-4" />
							</button>
						</TooltipTrigger>
						<TooltipContent withArrow>Reset theme</TooltipContent>
					</Tooltip>
				</div>
			</div>
		</ThemerPickerPlacementContext.Provider>
	)
}
