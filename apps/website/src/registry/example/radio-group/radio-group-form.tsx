"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Alert, AlertIcon, AlertTitle } from "@/registry/ui/alert"
import { Button } from "@/registry/ui/button"
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/registry/ui/field"
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group"

const options = [
	{ id: "m3", label: "M3" },
	{ id: "m3_pro", label: "M3 Pro" },
	{ id: "m3_max", label: "M3 Max" },
	{ id: "m4", label: "M4" },
	{ id: "m4_pro", label: "M4 Pro" },
	{ id: "m4_max", label: "M4 Max (Out of Stock)", disabled: true },
]

export default function RadioGroupForm() {
	const FormSchema = z.object({
		chip: z.string().nonempty({
			message: "You must select an option.",
		}),
	})

	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
		defaultValues: { chip: "" },
	})

	function onSubmit(values: z.infer<typeof FormSchema>) {
		const selected = options.find((o) => o.id === values.chip)?.id
		toast.custom(
			(t) => (
				<Alert
					variant="strong"
					color="success"
					onClose={() => toast.dismiss(t)}>
					<AlertIcon>
						<CheckCircle />
					</AlertIcon>
					<AlertTitle>Selected Option: {selected}</AlertTitle>
				</Alert>
			),
			{
				duration: 5000,
			}
		)
	}

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="w-[320px] space-y-6">
			<Controller
				control={form.control}
				name="chip"
				render={({ field, fieldState }) => (
					<FieldSet data-invalid={fieldState.invalid}>
						<FieldLegend variant="label">Select Your ARM Chip</FieldLegend>
						<RadioGroup
							value={field.value}
							onValueChange={field.onChange}
							aria-invalid={fieldState.invalid}>
							{options.map((opt) => (
								<Field orientation="horizontal" key={opt.id}>
									<RadioGroupItem
										value={opt.id}
										id={opt.id}
										disabled={opt.disabled}
										aria-invalid={fieldState.invalid}
									/>
									<FieldLabel htmlFor={opt.id}>{opt.label}</FieldLabel>
								</Field>
							))}
						</RadioGroup>
						{fieldState.invalid ? (
							<FieldError errors={[fieldState.error]} />
						) : (
							<FieldDescription>
								Choose one option before submitting.
							</FieldDescription>
						)}
					</FieldSet>
				)}
			/>
			<div className="flex items-center justify-end gap-2.5">
				<Button type="submit">Submit</Button>
			</div>
		</form>
	)
}
