"use client"

import { useId } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Button } from "@/registry/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/registry/ui/field"
import { Switch } from "@/registry/ui/switch"

const FormSchema = z.object({
	marketing_emails: z.boolean().default(false).optional(),
})

export default function SwitchForm() {
	const id = useId()

	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
		defaultValues: {
			marketing_emails: false,
		},
	})

	function onSubmit(data: z.infer<typeof FormSchema>) {
		toast("You submitted the following values", {
			description: JSON.stringify(data, null, 2),
		})
	}

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="flex w-[340px] flex-col gap-5">
			<div className="w-full space-y-4">
				<Controller
					control={form.control}
					name="marketing_emails"
					render={({ field }) => (
						<Field
							orientation="horizontal"
							className="border-border has-data-[state=checked]:border-primary-border items-start rounded-xl border p-4">
							<div className="grid grow gap-2">
								<FieldLabel htmlFor={id} className="cursor-pointer">
									Marketing emails
								</FieldLabel>
								<FieldDescription className="text-fg-tertiary">
									Get notified about new features, <br />
									product announcements, and more.
								</FieldDescription>
							</div>
							<Switch
								size="sm"
								id={id}
								checked={field.value}
								onCheckedChange={field.onChange}
							/>
						</Field>
					)}
				/>
			</div>
			<Button type="submit" className="w-full">
				Submit
			</Button>
		</form>
	)
}
