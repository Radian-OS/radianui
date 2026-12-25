"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Button } from "@/registry/ui/button"
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/registry/ui/field"
import { OTPField, OTPHiddenInput, OTPInput } from "@/registry/ui/otp-field"

const FormSchema = z.object({
	pin: z.string().min(6, {
		message: "Your OTP must be 6 characters.",
	}),
})

export default function InputOTPForm() {
	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
		defaultValues: {
			pin: "",
		},
	})

	function onSubmit(data: z.infer<typeof FormSchema>) {
		toast("You submitted the following values:", {
			description: JSON.stringify(data, null, 2),
		})
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
			<Controller
				control={form.control}
				name="pin"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="otp-form-pin">One-Time Password</FieldLabel>
						<OTPField
							id="otp-form-pin"
							value={field.value}
							aria-invalid={fieldState.invalid}
							onValueChange={field.onChange}
							autoFocus>
							{Array.from({ length: 6 }).map((_, index) => (
								<OTPInput key={index} index={index} />
							))}
							<OTPHiddenInput />
						</OTPField>
						{fieldState.invalid ? (
							<FieldError errors={[fieldState.error]} />
						) : (
							<FieldDescription>
								Please enter the OTP sent to your phone.
							</FieldDescription>
						)}
					</Field>
				)}
			/>
			<Button type="submit">Submit</Button>
		</form>
	)
}
