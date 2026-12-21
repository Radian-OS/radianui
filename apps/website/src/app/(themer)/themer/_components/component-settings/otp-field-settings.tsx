"use client"

import { type ReactNode, useId, useState } from "react"
import { OTPField, OTPInput } from "@/components/ui/otp-field"
import { otpInputVariants } from "@/registry/ui/otp-field"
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
	OTP_FIELD_RADIUS_PRESETS,
	OTP_FIELD_SIZES,
	type OTPFieldConfig,
	type OTPFieldRadiusPreset,
	type OTPFieldSize,
	DEFAULT_OTP_FIELD_CONFIG,
} from "@/registry/component-presets/otp-field-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	OTP_FIELD_RADIUS_PRESETS
) as OTPFieldRadiusPreset[]

export function updateOtpField(updates?: Partial<OTPFieldConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			OTPField: updates
				? {
						...DEFAULT_OTP_FIELD_CONFIG,
						...params.components.OTPField,
						...updates,
					}
				: undefined,
		},
	})
}

export const setOtpFieldConfig = updateOtpField

function OtpFieldPreview({
	componentConfig,
	onMeasure,
}: {
	componentConfig?: OTPFieldConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<div
						className={cn(
							otpInputVariants({ size: componentConfig?.size }),
							"transition-none"
						)}
					/>
				)
			}>
			<OTPField defaultValue="12" aria-label="OTP field preview">
				<OTPInput aria-label="Digit 1" />
				<OTPInput aria-label="Digit 2" />
				<OTPInput aria-label="Digit 3" />
				<OTPInput aria-label="Digit 4" />
			</OTPField>
		</ComponentPreview>
	)
}

export function OtpFieldSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const otpConfig = params.components.OTPField
	const size = otpConfig?.size ?? DEFAULT_OTP_FIELD_CONFIG.size
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateOtpField()
	}
	const shuffle = () => {
		updateOtpField({
			radius: PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)],
			size: OTP_FIELD_SIZES[Math.floor(Math.random() * OTP_FIELD_SIZES.length)]
				.value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={otpConfig?.radius}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => OTP_FIELD_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateOtpField({ radius })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={sizeId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Size
				</Label>
				<Select
					value={size}
					onValueChange={(value) =>
						updateOtpField({ size: value as OTPFieldSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{OTP_FIELD_SIZES.map(({ value }) => (
							<SelectItem
								key={value}
								value={value}
								className={mobile ? "min-h-10" : undefined}>
								{value}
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
				name="OTP Field"
				preview={
					<OtpFieldPreview
						componentConfig={otpConfig}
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
			name="OTP Field"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<OtpFieldPreview
								componentConfig={otpConfig}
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
