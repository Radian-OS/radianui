"use client"

import { type ReactNode, useId, useState } from "react"
import {
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	Home,
	Settings,
} from "lucide-react"
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
} from "@/components/ui/sidebar"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Card, CardContent } from "@/registry/ui/card"
import { Label } from "@/registry/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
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
	DEFAULT_SIDEBAR_CONFIG,
	SIDEBAR_BUTTON_VARIANTS,
	SIDEBAR_PADDING_PRESETS,
	SIDEBAR_RADIUS_PRESETS,
	SIDEBAR_THEMES,
	type SidebarButtonVariant,
	type SidebarConfig,
	type SidebarPaddingPreset,
	type SidebarTheme,
} from "@/registry/component-presets/sidebar-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	SIDEBAR_PADDING_PRESETS
) as SidebarPaddingPreset[]

export function updateSidebar(updates?: Partial<SidebarConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Sidebar: updates
				? {
						...DEFAULT_SIDEBAR_CONFIG,
						...params.components.Sidebar,
						...updates,
					}
				: undefined,
		},
	})
}

export const setSidebarConfig = updateSidebar

function SidebarPreview({
	variant,
	onMeasure,
}: {
	variant?: SidebarButtonVariant
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-md px-2 py-2 transition-none" />
			}>
			<SidebarProvider className="min-h-0 w-full">
				<Sidebar
					collapsible="none"
					className="border-border h-auto w-full rounded-lg border">
					<SidebarContent>
						<SidebarGroup className="p-2">
							<SidebarGroupContent>
								<SidebarMenu>
									<SidebarMenuItem>
										<SidebarMenuButton size="sm" variant={variant} isActive>
											<Home className="size-4" />
											<span>Overview</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton size="sm" variant={variant}>
											<Settings className="size-4" />
											<span>Settings</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
			</SidebarProvider>
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentVariant =
		params.components.Sidebar?.variant ?? DEFAULT_SIDEBAR_CONFIG.variant

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default sidebar item variant">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							SIDEBAR_BUTTON_VARIANTS.find(
								(entry) => entry.value === currentVariant
							)?.label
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
						aria-label="Back to sidebar settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{SIDEBAR_BUTTON_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentVariant === value}
									onClick={() => updateSidebar({ variant: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentVariant === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<SidebarPreview variant={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function SidebarSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const sidebarConfig = params.components.Sidebar
	const variant = sidebarConfig?.variant ?? DEFAULT_SIDEBAR_CONFIG.variant
	const theme = sidebarConfig?.theme ?? DEFAULT_SIDEBAR_CONFIG.theme
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const themeId = useId()

	const reset = () => {
		updateSidebar()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateSidebar({
			padding: pickPreset(),
			radius: pickPreset(),
			variant:
				SIDEBAR_BUTTON_VARIANTS[
					Math.floor(Math.random() * SIDEBAR_BUTTON_VARIANTS.length)
				].value,
			theme:
				SIDEBAR_THEMES[Math.floor(Math.random() * SIDEBAR_THEMES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={sidebarConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => SIDEBAR_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateSidebar({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={sidebarConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => SIDEBAR_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateSidebar({ padding })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={themeId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Theme
				</Label>
				<Select
					value={theme}
					onValueChange={(value) =>
						updateSidebar({ theme: value as SidebarTheme })
					}>
					<SelectTrigger
						id={themeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{SIDEBAR_THEMES.map(({ value, label }) => (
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
				name="Sidebar"
				variant={variant}
				variants={SIDEBAR_BUTTON_VARIANTS}
				onSelectVariant={(value) => updateSidebar({ variant: value })}
				renderVariant={(value) => <SidebarPreview variant={value} />}
				preview={<SidebarPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Sidebar"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<SidebarPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
