"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { Button } from "@/registry/ui/button"
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/registry/ui/field"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"

const FormSchema = z.object({
	role: z.string().min(1, { error: "Please select a role" }),
})

type FormValues = z.infer<typeof FormSchema>

export default function SelectForm() {
	const form = useForm<FormValues>({
		resolver: zodResolver(FormSchema),
		defaultValues: {
			role: "",
		},
	})

	function onSubmit(values: FormValues) {
		toast("You submitted the following values:", {
			description: JSON.stringify(values, null, 2),
		})
	}

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="w-full max-w-80 space-y-6">
			<Controller
				control={form.control}
				name="role"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid} className="w-full">
						<FieldLabel htmlFor="select-form-role">Role</FieldLabel>
						<Select value={field.value} onValueChange={field.onChange}>
							<SelectTrigger
								id="select-form-role"
								aria-invalid={fieldState.invalid}>
								<SelectValue placeholder="Select a role" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="admin">Admin</SelectItem>
								<SelectItem value="editor">Editor</SelectItem>
								<SelectItem value="viewer">Viewer</SelectItem>
							</SelectContent>
						</Select>
						{fieldState.invalid ? (
							<FieldError errors={[fieldState.error]} />
						) : (
							<FieldDescription>
								Choose your role in the system.
							</FieldDescription>
						)}
					</Field>
				)}
			/>
			<Button type="submit">Submit</Button>
		</form>
	)
}
