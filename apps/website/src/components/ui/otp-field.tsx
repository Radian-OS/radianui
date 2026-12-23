"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	OTP_FIELD_RADIUS_PRESETS,
	type OTPFieldSize,
} from "@/registry/component-presets/otp-field-presets"
import {
	OTPField as RealOTPField,
	OTPInput as RealOTPInput,
	OTPHiddenInput,
	otpInputVariants,
	type OTPFieldProps,
	type OTPInputProps,
	type OTPHiddenInputProps,
} from "@/registry/ui/otp-field"

export { OTPHiddenInput, otpInputVariants }
export type { OTPFieldProps, OTPInputProps, OTPHiddenInputProps }

const OTPSizeContext = React.createContext<OTPFieldSize>("lg")

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

export function OTPField({ size, children, ...props }: OTPFieldProps) {
	const configSize = useThemerStore(
		(state) => state.params.components.OTPField?.size
	)
	const effectiveSize = size ?? configSize ?? "lg"

	return (
		<OTPSizeContext.Provider value={effectiveSize}>
			<RealOTPField size={effectiveSize} {...props}>
				{children}
			</RealOTPField>
		</OTPSizeContext.Provider>
	)
}

export function OTPInput({ className, ...props }: OTPInputProps) {
	const size = React.useContext(OTPSizeContext)
	const radiusPreset = useThemerStore(
		(state) => state.params.components.OTPField?.radius
	)
	const radius = radiusPreset
		? OTP_FIELD_RADIUS_PRESETS[radiusPreset][size]
		: undefined

	return (
		<RealOTPInput
			{...props}
			className={cn(getRadiusClass(radius), className)}
		/>
	)
}
