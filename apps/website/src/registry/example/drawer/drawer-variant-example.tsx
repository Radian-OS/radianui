"use client"

import { useId, useState, type ComponentProps, type ReactNode } from "react"
import { Flag } from "@radianui/flags"
import { Wallet } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/registry/ui/drawer"
import { Input, InputWrapper } from "@/registry/ui/input"
import { Label } from "@/registry/ui/label"
import { ScrollArea } from "@/registry/ui/scroll-area"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs"

const variants = [
	{ value: "rounded", label: "Rounded" },
	{ value: "float", label: "Float" },
	{ value: "default", label: "Default" },
] as const

function BillingField({
	label,
	...props
}: ComponentProps<typeof Input> & { label: string }) {
	const id = useId()

	return (
		<div className="flex min-w-0 flex-col gap-1.5">
			<Label htmlFor={id}>{label}</Label>
			<Input {...props} id={id} />
		</div>
	)
}

type BillingDrawerProps = Pick<
	ComponentProps<typeof Drawer>,
	"variant" | "direction" | "backdrop" | "handle"
> & {
	label: ReactNode
}

const handlePadding = {
	left: "pr-6",
	right: "pl-6",
	top: "pb-7",
	bottom: "pt-7",
}

export function BillingDrawer({
	variant = "default",
	direction = "right",
	backdrop = "overlay",
	handle = false,
	label,
}: BillingDrawerProps) {
	const [open, setOpen] = useState(false)
	const id = useId()
	const isFullWidth = direction === "top" || direction === "bottom"

	return (
		<Drawer
			variant={variant}
			direction={direction}
			backdrop={backdrop}
			handle={handle}
			open={open}
			onOpenChange={setOpen}>
			<DrawerTrigger asChild>
				<Button variant="outline" color="neutral">
					{label}
				</Button>
			</DrawerTrigger>
			<DrawerContent
				className={cn(
					"gap-0 p-0",
					isFullWidth ? "h-[50dvh] w-full" : "w-110 max-w-full",
					handle && handlePadding[direction]
				)}>
				<form
					className="flex min-h-0 flex-1 flex-col"
					onSubmit={(event) => {
						event.preventDefault()
						setOpen(false)
					}}>
					<ScrollArea className="min-h-0 flex-1" data-vaul-no-drag>
						<div className="px-5 py-6">
							<DrawerHeader className="border-soft gap-5 border-b pb-6">
								<span className="bg-fill1-alpha text-fg-secondary flex size-10 items-center justify-center rounded-md">
									<Wallet aria-hidden="true" className="size-5" />
								</span>
								<div className="flex flex-col gap-1">
									<DrawerTitle className="leading-6">
										Billing Details
									</DrawerTitle>
									<DrawerDescription className="leading-5">
										Manage cardholder information and regional tax settings.
									</DrawerDescription>
								</div>
							</DrawerHeader>
							<Tabs
								defaultValue="card"
								className={cn("mt-6 gap-4", isFullWidth && "gap-5")}>
								<TabsList width="full" aria-label="Payment method">
									<TabsTrigger value="card">Credit card</TabsTrigger>
									<TabsTrigger value="paypal">PayPal</TabsTrigger>
								</TabsList>
								<TabsContent value="card" className="flex flex-col gap-4">
									<BillingField label="Name on card" autoComplete="cc-name" />
									<div className="flex flex-col gap-1.5">
										<Label htmlFor={`${id}-card`}>Card Number</Label>
										<InputWrapper className="w-full">
											<Image
												src="/mastercard.svg"
												width={18}
												height={12}
												alt=""
											/>
											<Input
												id={`${id}-card`}
												placeholder="0000 0000 0000 0000"
												inputMode="numeric"
												autoComplete="cc-number"
											/>
										</InputWrapper>
									</div>
									<div className="grid grid-cols-2 gap-4">
										<BillingField
											label="Expiry Date"
											inputMode="numeric"
											autoComplete="cc-exp"
										/>
										<BillingField
											label="CVV"
											inputMode="numeric"
											autoComplete="cc-csc"
										/>
									</div>
								</TabsContent>
								<TabsContent value="paypal">
									<BillingField
										label="PayPal email"
										type="email"
										autoComplete="email"
									/>
								</TabsContent>
							</Tabs>
							<div className="border-soft mt-6 flex flex-col gap-4 border-t pt-6">
								<div className="flex flex-col gap-1.5">
									<Label htmlFor={`${id}-country`}>Country</Label>
									<Select>
										<SelectTrigger id={`${id}-country`} className="w-full">
											<SelectValue
												placeholder={
													<span className="flex items-center gap-1.5">
														<Flag country="US" size={16} />
														Select Country
													</span>
												}
											/>
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="US">United States</SelectItem>
											<SelectItem value="CA">Canada</SelectItem>
											<SelectItem value="GB">United Kingdom</SelectItem>
										</SelectContent>
									</Select>
								</div>
								<BillingField
									label="Address Line 1"
									autoComplete="address-line1"
								/>
								<BillingField
									label="Address Line 2"
									autoComplete="address-line2"
								/>
								<div className="grid grid-cols-2 gap-4">
									<div className="flex min-w-0 flex-col gap-1.5">
										<Label htmlFor={`${id}-state`}>State</Label>
										<Select>
											<SelectTrigger
												id={`${id}-state`}
												className="w-full"
												aria-label="State">
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="CA">California</SelectItem>
												<SelectItem value="NY">New York</SelectItem>
												<SelectItem value="TX">Texas</SelectItem>
												<SelectItem value="other">Other</SelectItem>
											</SelectContent>
										</Select>
									</div>
									<BillingField
										label="Postal Code"
										autoComplete="postal-code"
									/>
								</div>
							</div>
						</div>
					</ScrollArea>
					<DrawerFooter
						className={cn(
							"border-soft shrink-0 justify-between border-t px-5 py-4",
							isFullWidth && "bg-fill1"
						)}>
						<DrawerClose>
							<Button type="button" variant="outline" color="neutral">
								Cancel
							</Button>
						</DrawerClose>
						<Button type="submit">Save changes</Button>
					</DrawerFooter>
				</form>
			</DrawerContent>
		</Drawer>
	)
}

export default function DrawerVariantExample() {
	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			{variants.map((variant) => (
				<BillingDrawer
					key={variant.value}
					variant={variant.value}
					label={variant.label}
				/>
			))}
		</div>
	)
}
