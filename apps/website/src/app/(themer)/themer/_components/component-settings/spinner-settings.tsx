"use client"

import { type ReactNode, useId, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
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
	DEFAULT_SPINNER_CONFIG,
	SPINNER_SIZES,
	SPINNER_VARIANTS,
	type SpinnerConfig,
	type SpinnerVariant,
} from "@/registry/component-presets/spinner-presets"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview } from "./component-preview"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { MobileComponentSettings } from "./mobile-component-settings"

export function updateSpinner(updates?: Partial<SpinnerConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Spinner: updates
				? {
						...DEFAULT_SPINNER_CONFIG,
						...params.components.Spinner,
						...updates,
					}
				: undefined,
		},
	})
}

export const setSpinnerConfig = updateSpinner

function SpinnerPreview({ variant }: { variant?: SpinnerVariant }) {
	return (
		<ComponentPreview>
			<Spinner variant={variant} className="text-primary" />
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentVariant =
		params.components.Spinner?.variant ?? DEFAULT_SPINNER_CONFIG.variant

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default spinner variant">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							SPINNER_VARIANTS.find((entry) => entry.value === currentVariant)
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
						aria-label="Back to spinner settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{SPINNER_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentVariant === value}
									onClick={() => updateSpinner({ variant: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentVariant === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<SpinnerPreview variant={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function SpinnerSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const spinnerConfig = params.components.Spinner
	const size = spinnerConfig?.size ?? DEFAULT_SPINNER_CONFIG.size
	const variant = spinnerConfig?.variant ?? DEFAULT_SPINNER_CONFIG.variant
	const sizeId = useId()

	const reset = () => {
		updateSpinner()
	}
	const shuffle = () => {
		updateSpinner({
			size: SPINNER_SIZES[Math.floor(Math.random() * SPINNER_SIZES.length)]
				.value,
			variant:
				SPINNER_VARIANTS[Math.floor(Math.random() * SPINNER_VARIANTS.length)]
					.value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={sizeId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Size
				</Label>
				<Select
					value={String(size)}
					onValueChange={(value) => updateSpinner({ size: Number(value) })}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{SPINNER_SIZES.map(({ value, label }) => (
							<SelectItem
								key={value}
								value={String(value)}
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
				name="Spinner"
				variant={variant}
				variants={SPINNER_VARIANTS}
				onSelectVariant={(value) => updateSpinner({ variant: value })}
				renderVariant={(value) => <SpinnerPreview variant={value} />}
				preview={<SpinnerPreview />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Spinner"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<SpinnerPreview />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
