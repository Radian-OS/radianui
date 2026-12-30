"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import z from "zod"
import { Button } from "@/registry/ui/button"
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/registry/ui/field"
import { TextArea } from "@/registry/ui/text-area"

const FormSchema = z.object({
	review: z
		.string()
		.min(12, {
			error: "Review needs to be atleast 12 characters long",
		})
		.max(500, { error: "Review cannot be longer than 500 characters" }),
})

type FormValues = z.infer<typeof FormSchema>

export default function TextAreaForm() {
	const form = useForm<FormValues>({
		resolver: zodResolver(FormSchema),
		defaultValues: {
			review: "",
		},
	})

	function onSubmit(data: FormValues) {
		toast("You submitted the following values:", {
			description: JSON.stringify(data, null, 2),
		})
	}

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="w-full max-w-md space-y-6">
			<Controller
				control={form.control}
				name="review"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="textarea-review">Leave a review</FieldLabel>

						<TextArea
							id="textarea-review"
							aria-invalid={fieldState.invalid}
							placeholder="Write your review here."
							className="max-h-55 min-h-16 w-full max-w-md resize-y"
							{...field}
						/>

						{fieldState.invalid ? (
							<FieldError errors={[fieldState.error]} />
						) : (
							<FieldDescription>
								Leave a review between 12 to 500 characters long.
							</FieldDescription>
						)}
					</Field>
				)}
			/>

			<Button type="submit">Submit</Button>
		</form>
	)
}
