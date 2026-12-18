"use client"

import { type ReactNode, useId, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/registry/ui/card"
import { Label } from "@/registry/ui/label"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	DEFAULT_DRAWER_CONFIG,
	DRAWER_BACKDROPS,
	DRAWER_DIRECTIONS,
	DRAWER_PADDING_PRESETS,
	DRAWER_RADIUS_PRESETS,
	DRAWER_VARIANTS,
	type DrawerBackdrop,
	type DrawerConfig,
	type DrawerDirection,
	type DrawerPaddingPreset,
	type DrawerVariant,
} from "@/registry/component-presets/drawer-presets"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	DRAWER_PADDING_PRESETS
) as DrawerPaddingPreset[]

export function updateDrawer(updates?: Partial<DrawerConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Drawer: updates
				? {
						...DEFAULT_DRAWER_CONFIG,
						...params.components.Drawer,
						...updates,
					}
				: undefined,
		},
	})
}

export const setDrawerConfig = updateDrawer

function DrawerPreview({
	variant,
	componentConfig,
	onMeasure,
}: {
	variant?: DrawerVariant
	componentConfig?: DrawerConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.Drawer)
	const activeVariant =
		variant ??
		componentConfig?.variant ??
		config?.variant ??
		DEFAULT_DRAWER_CONFIG.variant
	const activeBackdrop =
		componentConfig?.backdrop ??
		config?.backdrop ??
		DEFAULT_DRAWER_CONFIG.backdrop
	const activeDirection =
		componentConfig?.direction ??
		config?.direction ??
		DEFAULT_DRAWER_CONFIG.direction
	const radius = config?.radius
		? DRAWER_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? DRAWER_PADDING_PRESETS[config.padding]
		: undefined

	const effectiveRadius = activeVariant === "default" ? 0 : (radius ?? 12)
	const borderRadiusStyle =
		activeVariant === "float"
			? `${effectiveRadius}px`
			: activeVariant === "rounded"
				? activeDirection === "right"
					? `${effectiveRadius}px 0 0 ${effectiveRadius}px`
					: activeDirection === "left"
						? `0 ${effectiveRadius}px ${effectiveRadius}px 0`
						: activeDirection === "top"
							? `0 0 ${effectiveRadius}px ${effectiveRadius}px`
							: `${effectiveRadius}px ${effectiveRadius}px 0 0`
				: "0px"

	const isHorizontal = activeDirection === "left" || activeDirection === "right"

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<div
						className={cn(
							"p-5 transition-none",
							activeVariant !== "default" && "rounded-xl"
						)}
					/>
				)
			}>
			<div
				className={cn(
					"relative flex h-24 w-full overflow-hidden rounded-md",
					activeDirection === "right" && "justify-end",
					activeDirection === "left" && "justify-start",
					activeDirection === "top" && "items-start",
					activeDirection === "bottom" && "items-end",
					activeVariant === "float" && "p-1.5"
				)}>
				<div
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute inset-0 rounded-md",
						activeBackdrop === "overlay" && "bg-black/50",
						activeBackdrop === "blur" && "bg-black/15 backdrop-blur-sm",
						activeBackdrop === "transparent" && "bg-transparent"
					)}
				/>
				<div
					style={{
						borderRadius: borderRadiusStyle,
						padding:
							padding !== undefined
								? `${Math.round(padding * 0.5)}px`
								: undefined,
					}}
					className={cn(
						"bg-bg outline-border relative z-10 flex flex-col gap-1 p-2.5 outline",
						activeVariant === "float" && "shadow-lg",
						isHorizontal ? "h-full w-3/5" : "h-3/5 w-full"
					)}>
					<p className="text-fg text-[11px] font-semibold">Drawer</p>
					<p className="text-fg-secondary text-[10px] leading-tight">
						Slide-over panel content.
					</p>
				</div>
			</div>
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentVariant =
		params.components.Drawer?.variant ?? DEFAULT_DRAWER_CONFIG.variant

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default drawer variant">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							DRAWER_VARIANTS.find((entry) => entry.value === currentVariant)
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
				aria-label="Default variant">
				<div className="border-border flex h-9 items-center gap-1 border-b px-2">
					<IconButton
						size="xs"
						variant="ghost"
						color="neutral"
						aria-label="Back to drawer settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{DRAWER_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentVariant === value}
									onClick={() => updateDrawer({ variant: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentVariant === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<DrawerPreview variant={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function DrawerSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const drawerConfig = params.components.Drawer
	const variant = drawerConfig?.variant ?? DEFAULT_DRAWER_CONFIG.variant
	const backdrop = drawerConfig?.backdrop ?? DEFAULT_DRAWER_CONFIG.backdrop
	const direction = drawerConfig?.direction ?? DEFAULT_DRAWER_CONFIG.direction
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const backdropId = useId()
	const directionId = useId()

	const reset = () => {
		updateDrawer()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateDrawer({
			padding: pickPreset(),
			radius: pickPreset(),
			variant:
				DRAWER_VARIANTS[Math.floor(Math.random() * DRAWER_VARIANTS.length)]
					.value,
			backdrop:
				DRAWER_BACKDROPS[Math.floor(Math.random() * DRAWER_BACKDROPS.length)]
					.value,
			direction:
				DRAWER_DIRECTIONS[Math.floor(Math.random() * DRAWER_DIRECTIONS.length)]
					.value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={drawerConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => DRAWER_RADIUS_PRESETS[preset]}
				onValueChange={(radius) =>
					updateDrawer({
						radius,
						...(variant === "default" ? { variant: "rounded" } : {}),
					})
				}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={drawerConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => DRAWER_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateDrawer({ padding })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={directionId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Direction
				</Label>
				<Select
					value={direction}
					onValueChange={(value) =>
						updateDrawer({ direction: value as DrawerDirection })
					}>
					<SelectTrigger
						id={directionId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{DRAWER_DIRECTIONS.map(({ value, label }) => (
							<SelectItem
								key={value}
								value={value}
								className={mobile ? "min-h-10" : undefined}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={backdropId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Backdrop
				</Label>
				<Select
					value={backdrop}
					onValueChange={(value) =>
						updateDrawer({ backdrop: value as DrawerBackdrop })
					}>
					<SelectTrigger
						id={backdropId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{DRAWER_BACKDROPS.map(({ value, label }) => (
							<SelectItem
								key={value}
								value={value}
								className={mobile ? "min-h-10" : undefined}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Drawer"
				variant={variant}
				variants={DRAWER_VARIANTS}
				onSelectVariant={(value) => updateDrawer({ variant: value })}
				renderVariant={(value) => <DrawerPreview variant={value} />}
				preview={
					<DrawerPreview
						componentConfig={drawerConfig}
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
			name="Drawer"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<DrawerPreview
								componentConfig={drawerConfig}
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
