"use client"

import { type ReactNode, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Card, CardContent } from "@/registry/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import {
	DEFAULT_TOOLTIP_CONFIG,
	TOOLTIP_PADDING_PRESETS,
	TOOLTIP_PY_PRESETS,
	TOOLTIP_RADIUS_PRESETS,
	TOOLTIP_THEMES,
	type TooltipConfig,
	type TooltipPaddingPreset,
	type TooltipTheme,
} from "@/registry/component-presets/tooltip-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	TOOLTIP_PADDING_PRESETS
) as TooltipPaddingPreset[]

export function updateTooltip(updates?: Partial<TooltipConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Tooltip: updates
				? {
						...DEFAULT_TOOLTIP_CONFIG,
						...params.components.Tooltip,
						...updates,
					}
				: undefined,
		},
	})
}

export const setTooltipConfig = updateTooltip

function TooltipPreview({
	theme,
	componentConfig,
	onMeasure,
}: {
	theme?: TooltipTheme
	componentConfig?: TooltipConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.Tooltip)
	const activeTheme =
		theme ??
		componentConfig?.theme ??
		config?.theme ??
		DEFAULT_TOOLTIP_CONFIG.theme
	const radius = config?.radius
		? TOOLTIP_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? TOOLTIP_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding ? TOOLTIP_PY_PRESETS[config.padding] : undefined

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-md px-2 py-1.5 transition-none" />
			}>
			<div
				className={cn(
					"rounded-md px-2 py-1.5 text-[13px]/4 shadow-md shadow-black/5",
					activeTheme === "light"
						? "bg-elevation-level1 text-fg-secondary border-border border"
						: "bg-black-inverse text-white-inverse",
					getRadiusClass(radius),
					getPxClass(px),
					getPyClass(py)
				)}>
				Add to library
			</div>
		</ComponentPreview>
	)
}

function ThemePicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentTheme =
		params.components.Tooltip?.theme ?? DEFAULT_TOOLTIP_CONFIG.theme

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default tooltip theme">
					<span>Default theme</span>
					<span className="flex items-center gap-1">
						{
							TOOLTIP_THEMES.find((entry) => entry.value === currentTheme)
								?.label
						}
						<ChevronRight className="text-fg-tertiary" />
					</span>
				</ControlButton>
			</PopoverTrigger>
			<PopoverContent
				{...placement}
				collisionPadding={12}
				className="bg-bg w-70 max-w-[calc(100vw-1.5rem)] rounded-xl p-0 shadow-lg"
				aria-label="Default theme">
				<div className="border-border flex h-9 items-center gap-1 border-b px-2">
					<IconButton
						size="xs"
						variant="ghost"
						color="neutral"
						aria-label="Back to tooltip settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default theme</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{TOOLTIP_THEMES.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} theme`}
									aria-pressed={currentTheme === value}
									onClick={() => updateTooltip({ theme: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentTheme === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<TooltipPreview theme={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function TooltipSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const tooltipConfig = params.components.Tooltip
	const theme = tooltipConfig?.theme ?? DEFAULT_TOOLTIP_CONFIG.theme
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateTooltip()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateTooltip({
			padding: pickPreset(),
			radius: pickPreset(),
			theme:
				TOOLTIP_THEMES[Math.floor(Math.random() * TOOLTIP_THEMES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={tooltipConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => TOOLTIP_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateTooltip({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={tooltipConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => TOOLTIP_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateTooltip({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Tooltip"
				variant={theme}
				variants={TOOLTIP_THEMES}
				onSelectVariant={(value) => updateTooltip({ theme: value })}
				renderVariant={(value) => <TooltipPreview theme={value} />}
				preview={
					<TooltipPreview
						componentConfig={tooltipConfig}
						onMeasure={setDimensions}
					/>
				}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Tooltip"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<ThemePicker />
						<CardContent className="p-0">
							<TooltipPreview
								componentConfig={tooltipConfig}
								onMeasure={setDimensions}
							/>
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
