"use client"

import { useThemerStore } from "@/lib/themer-store"
import {
	RadioGroup as RealRadioGroup,
	RadioGroupItem,
	radioItemVariants,
	type RadioGroupProps,
	type RadioGroupItemProps,
} from "@/registry/ui/radio-group"

export { RadioGroupItem, radioItemVariants }
export type { RadioGroupProps, RadioGroupItemProps }

export function RadioGroup({ size, ...props }: RadioGroupProps) {
	const configSize = useThemerStore(
		(state) => state.params.components.RadioGroup?.size
	)

	return <RealRadioGroup size={size ?? configSize ?? "sm"} {...props} />
}
