"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { PoundSterling } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Button } from "@/registry/ui/button"
import { Field, FieldError, FieldLabel } from "@/registry/ui/field"
import { Input, InputWrapper } from "@/registry/ui/input"
import { Slider, SliderThumb } from "@/registry/ui/slider"

const MIN_PRICE = 100
const MAX_PRICE = 2000

const schema = z.object({
	range: z
		.array(z.number())
		.length(2, "You must select both minimum and maximum values.")
		.refine(([min, max]) => max > min, {
			error: "Maximum value must be greater than minimum value.",
		})
		.refine(([min, max]) => min >= MIN_PRICE && max <= MAX_PRICE, {
			error: `Values must be within range of ${MIN_PRICE} and ${MAX_PRICE}`,
		}),
})

type FormValues = z.infer<typeof schema>

export default function PriceRange() {
	const form = useForm<FormValues>({
		resolver: zodResolver(schema),
		defaultValues: {
			range: [550, 1500],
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
				name="range"
				render={({ field, fieldState }) => (
					<Field data-invalid={fieldState.invalid}>
						<FieldLabel>Price Range</FieldLabel>

						<Slider
							min={MIN_PRICE}
							max={MAX_PRICE}
							value={field.value}
							onValueChange={(values) => field.onChange(values)}
							defaultValue={[MIN_PRICE, MAX_PRICE]}>
							<SliderThumb />
							<SliderThumb />
						</Slider>

						<div className="mt-4 flex w-full items-center gap-5">
							<Field>
								<FieldLabel htmlFor="min-price-input">Min Price</FieldLabel>
								<InputWrapper>
									<Input
										id="min-price-input"
										value={field.value[0]}
										aria-invalid={fieldState.invalid}
										onChange={(e) => {
											const value = Number(e.target.value)
											if (isNaN(value)) return
											field.onChange([value, field.value[1]])
										}}
										onBlur={() =>
											field.onChange([
												Math.min(MAX_PRICE, field.value[0]),
												field.value[1],
											])
										}
									/>
									<PoundSterling className="size-4" />
								</InputWrapper>
							</Field>
							<Field>
								<FieldLabel htmlFor="max-price-input">Max Price</FieldLabel>
								<InputWrapper>
									<Input
										id="max-price-input"
										value={field.value[1]}
										aria-invalid={fieldState.invalid}
										onChange={(e) => {
											const value = Number(e.target.value)
											if (isNaN(value)) return
											field.onChange([field.value[0], value])
										}}
										onBlur={() =>
											field.onChange([
												field.value[0],
												Math.min(MAX_PRICE, field.value[1]),
											])
										}
									/>
									<PoundSterling className="size-4" />
								</InputWrapper>
							</Field>
						</div>

						{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
					</Field>
				)}
			/>

			<div className="flex items-center justify-end gap-2">
				<Button
					type="button"
					variant="outline"
					color="neutral"
					onClick={() => form.reset()}>
					Reset
				</Button>
				<Button type="submit">Submit</Button>
			</div>
		</form>
	)
}
