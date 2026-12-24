"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { CalendarIcon, CheckCircle } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Alert, AlertIcon, AlertTitle } from "@/registry/ui/alert"
import { Button } from "@/registry/ui/button"
import { Calendar } from "@/registry/ui/calendar"
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/registry/ui/field"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"

export default function DatePickerForm() {
	const [date, setDate] = useState<Date | undefined>()
	const [isPopoverOpen, setIsPopoverOpen] = useState(false)

	const FormSchema = z.object({
		deliveryDate: z
			.date()
			.optional()
			.refine((d) => d !== undefined, {
				message: "Please select a delivery date.",
			}),
	})

	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
	})

	function onSubmit(data: z.infer<typeof FormSchema>) {
		const formattedDate = format(data.deliveryDate!, "PPP")

		toast.custom(
			(t) => (
				<Alert
					variant="strong"
					color="success"
					onClose={() => toast.dismiss(t)}>
					<AlertIcon>
						<CheckCircle />
					</AlertIcon>
					<AlertTitle>
						Your delivery is scheduled for {formattedDate}
					</AlertTitle>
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
			className="flex w-[320px] flex-col gap-4">
			<Controller
				control={form.control}
				name="deliveryDate"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel htmlFor="delivery-date">Delivery Date</FieldLabel>
						<Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
							<PopoverTrigger asChild>
								<Button
									id="delivery-date"
									type="button"
									variant="outline"
									color="neutral"
									aria-invalid={fieldState.invalid}
									className="text-fg aria-invalid:border-error-border w-full justify-start gap-1.5 font-normal">
									{date ? (
										format(date, "PPP")
									) : (
										<span className="text-fg-tertiary">Pick a date</span>
									)}
									<CalendarIcon className="text-fg-tertiary ml-auto size-4" />
								</Button>
							</PopoverTrigger>
							<PopoverContent className="w-auto overflow-hidden p-0">
								<Calendar
									mode="single"
									className="rounded-none border-0 bg-transparent shadow-none"
									selected={date}
									onSelect={(value) => {
										setDate(value)
										field.onChange(value)
										setIsPopoverOpen(false)
									}}
									autoFocus
								/>
							</PopoverContent>
						</Popover>
						{fieldState.invalid ? (
							<FieldError errors={[fieldState.error]} />
						) : (
							<FieldDescription>
								This helps us plan and ensure timely delivery.
							</FieldDescription>
						)}
					</Field>
				)}
			/>
			<Button type="submit" className="w-full">
				Submit
			</Button>
		</form>
	)
}
