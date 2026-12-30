"use client"

import React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle, Wrench } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import z from "zod"
import { Alert, AlertIcon, AlertTitle } from "@/registry/ui/alert"
import { Button, IconButton } from "@/registry/ui/button"
import { Card, CardFooter, CardHeader } from "@/registry/ui/card"
import { Checkbox } from "@/registry/ui/checkbox"
import { Divider } from "@/registry/ui/divider"
import { Field, FieldError, FieldLabel } from "@/registry/ui/field"

const FormSchema = z.object({
	acceptTerms: z.boolean().refine((val) => val === true, {
		message: "You must check the box.",
	}),
})

const CheckboxForm = () => {
	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
		defaultValues: { acceptTerms: false },
	})

	function onSubmit() {
		toast.custom(
			(t) => (
				<Alert
					variant="strong"
					color="success"
					onClose={() => toast.dismiss(t)}>
					<AlertIcon>
						<CheckCircle />
					</AlertIcon>
					<AlertTitle>Your form has successfully submitted</AlertTitle>
				</Alert>
			),
			{ duration: 5000 }
		)
	}

	return (
		<Card className="w-full max-w-full gap-0 p-0 sm:w-130">
			<form onSubmit={form.handleSubmit(onSubmit)}>
				<CardHeader className="flex flex-col items-center gap-4 p-5 text-center">
					<IconButton color="warning" variant="soft" className="rounded-full">
						<Wrench />
					</IconButton>

					<div className="flex w-full flex-col items-center gap-2">
						<span className="text-fg text-base font-medium">
							Server maintenance
						</span>
						<p className="text-fg-secondary text-center text-sm font-normal">
							We are performing a scheduled system update to improve stability
							and performance. The workspace will be back online shortly.
						</p>
					</div>
				</CardHeader>
				<Divider />
				<CardFooter className="border-border flex flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:gap-3">
					<Controller
						control={form.control}
						name="acceptTerms"
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid} className="w-auto">
								<Field orientation="horizontal" className="w-auto">
									<Checkbox
										id="checkbox-accept-terms"
										checked={field.value}
										onCheckedChange={field.onChange}
										aria-invalid={fieldState.invalid}
										size="md"
									/>
									<FieldLabel
										htmlFor="checkbox-accept-terms"
										className="cursor-pointer">
										Don&apos;t show it again
									</FieldLabel>
								</Field>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<div className="flex w-full justify-start gap-3 sm:w-auto sm:items-center">
						<Button variant="outline" color="neutral" type="button">
							Cancel
						</Button>
						<Button color="primary" type="submit">
							Continue
						</Button>
					</div>
				</CardFooter>
			</form>
		</Card>
	)
}

export default CheckboxForm
