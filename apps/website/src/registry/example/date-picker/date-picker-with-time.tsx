"use client"

import * as React from "react"
import { format, setHours, setMinutes, setSeconds } from "date-fns"
import { Calendar as CalendarIcon, ClockIcon } from "lucide-react"
import { Button } from "@/registry/ui/button"
import { Calendar } from "@/registry/ui/calendar"
import { Input, InputWrapper } from "@/registry/ui/input"
import { Label } from "@/registry/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"

export default function DatePickerWithTimeExample() {
	const today = new Date()
	const id = React.useId()

	const [date, setDate] = React.useState<Date | undefined>()
	const [time, setTime] = React.useState<Date | undefined>(today)

	const [isPopoverOpen, setIsPopoverOpen] = React.useState(false)

	const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const [h, m, s] = e.target.value.split(":").map(Number)
		let updated = setHours(time!, h)
		updated = setMinutes(updated, m)
		updated = setSeconds(updated, s || 0)
		setTime(updated)
	}

	return (
		<Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
			<PopoverTrigger asChild>
				<Button
					type="button"
					variant="outline"
					className="text-fg w-[320px] justify-start gap-1.5"
					color="neutral">
					{date ? (
						`${format(date, "LLL dd, y")} ${time && `- ${format(time, "hh:mm a")}`}`
					) : (
						<span className="text-fg-tertiary text-sm font-normal">
							{" "}
							{`${format(new Date(), "LLL dd, y - hh:mm a")}`}
						</span>
					)}
					<CalendarIcon className="text-fg-tertiary ml-auto size-4" />
				</Button>
			</PopoverTrigger>
			<PopoverContent
				className="w-auto overflow-hidden p-0"
				align="start"
				side="top">
				<Calendar
					mode="single"
					className="rounded-none border-0 bg-transparent p-2 shadow-none"
					selected={date}
					onSelect={setDate}
				/>
				<div className="border-t p-3">
					<div className="flex items-center gap-3">
						<Label htmlFor={id}>Enter time</Label>
						<InputWrapper className="grow">
							<ClockIcon
								size={16}
								aria-hidden="true"
								className="text-fg-secondary/80 shrink-0"
							/>
							<Input
								id={id}
								type="time"
								step="1"
								value={format(time!, "HH:mm:ss")}
								onChange={handleTimeChange}
								className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
							/>
						</InputWrapper>
					</div>
				</div>
			</PopoverContent>
		</Popover>
	)
}
