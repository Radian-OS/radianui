"use client"

import { type ReactNode, useId, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion"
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
	ACCORDION_INDICATORS,
	ACCORDION_PADDING_PRESETS,
	ACCORDION_RADIUS_PRESETS,
	ACCORDION_VARIANTS,
	type AccordionConfig,
	type AccordionIndicator,
	type AccordionPaddingPreset,
	type AccordionVariant,
	DEFAULT_ACCORDION_CONFIG,
} from "@/registry/component-presets/accordion-presets"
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
	ACCORDION_PADDING_PRESETS
) as AccordionPaddingPreset[]

export function updateAccordion(updates?: Partial<AccordionConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Accordion: updates
				? {
						...DEFAULT_ACCORDION_CONFIG,
						...params.components.Accordion,
						...updates,
					}
				: undefined,
		},
	})
}

export const setAccordionConfig = updateAccordion

function AccordionPreview({
	variant,
	componentConfig,
	onMeasure,
}: {
	variant?: AccordionVariant
	componentConfig?: AccordionConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const activeVariant =
		variant ?? componentConfig?.variant ?? DEFAULT_ACCORDION_CONFIG.variant

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<div
						className={cn(
							"transition-none",
							activeVariant === "table"
								? "rounded-xl p-2.5"
								: activeVariant === "box"
									? "rounded-lg p-2.5"
									: "px-0 py-2.5"
						)}
					/>
				)
			}>
			<Accordion
				type="single"
				collapsible
				defaultValue="item-1"
				variant={variant}
				className="w-full">
				<AccordionItem value="item-1">
					<AccordionTrigger>What is Radian?</AccordionTrigger>
					<AccordionContent>
						Accessible, themeable UI components.
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-2">
					<AccordionTrigger>Is it customizable?</AccordionTrigger>
					<AccordionContent>
						Yes, configure variants, radius, and padding.
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentVariant =
		params.components.Accordion?.variant ?? DEFAULT_ACCORDION_CONFIG.variant

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default accordion variant">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							ACCORDION_VARIANTS.find((entry) => entry.value === currentVariant)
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
						aria-label="Back to accordion settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{ACCORDION_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentVariant === value}
									onClick={() => updateAccordion({ variant: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentVariant === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<AccordionPreview variant={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function AccordionSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const accordionConfig = params.components.Accordion
	const variant = accordionConfig?.variant ?? DEFAULT_ACCORDION_CONFIG.variant
	const indicator =
		accordionConfig?.indicator ?? DEFAULT_ACCORDION_CONFIG.indicator
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const indicatorId = useId()

	const reset = () => {
		updateAccordion()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateAccordion({
			padding: pickPreset(),
			radius: pickPreset(),
			variant:
				ACCORDION_VARIANTS[
					Math.floor(Math.random() * ACCORDION_VARIANTS.length)
				].value,
			indicator:
				ACCORDION_INDICATORS[
					Math.floor(Math.random() * ACCORDION_INDICATORS.length)
				].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={accordionConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => ACCORDION_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateAccordion({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={accordionConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => ACCORDION_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateAccordion({ padding })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={indicatorId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Indicator
				</Label>
				<Select
					value={indicator}
					onValueChange={(value) =>
						updateAccordion({ indicator: value as AccordionIndicator })
					}>
					<SelectTrigger
						id={indicatorId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{ACCORDION_INDICATORS.map(({ value, label }) => (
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
				name="Accordion"
				variant={variant}
				variants={ACCORDION_VARIANTS}
				onSelectVariant={(value) => updateAccordion({ variant: value })}
				renderVariant={(value) => <AccordionPreview variant={value} />}
				preview={
					<AccordionPreview
						componentConfig={accordionConfig}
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
			name="Accordion"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<AccordionPreview
								componentConfig={accordionConfig}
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
