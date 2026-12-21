import Image from "next/image"
import { Input, InputWrapper } from "@/registry/ui/input"
import { Label } from "@/registry/ui/label"

const CreditCardPreview = () => {
	return (
		<div className="flex w-80 flex-col gap-6">
			<div className="flex flex-col gap-1.5">
				<Label htmlFor="card-number-1">Card Number</Label>
				<div className="flex w-full gap-1">
					<InputWrapper>
						<Input id="card-number-1" placeholder="0000 0000 0000 0000" />
						<Image
							src="/creditcard.png"
							height={10.304}
							width={16}
							alt="Creditimg1"
						/>
					</InputWrapper>
				</div>
			</div>

			<div className="flex flex-col gap-1.5">
				<Label htmlFor="card-number-2">Card Number</Label>
				<div className="flex w-full gap-1">
					<InputWrapper>
						<Input id="card-number-2" placeholder="0000 0000 0000 0000" />
						<Image
							height={10.304}
							width={16}
							alt="Creditimg2"
							src="/creditcard.png"
						/>
					</InputWrapper>
					<Input placeholder="MM / YY" />
					<Input placeholder="CVC" />
				</div>
			</div>
			<div className="flex flex-col gap-1.5">
				<Label htmlFor="credit-card-number">Credit Card</Label>
				<div className="w-full">
					<InputWrapper
						className={`-ms rounded-b-none border-b-0 focus-within:z-30 focus-within:border-b`}>
						<Input id="credit-card-number" placeholder="Card Number" />
						<Image
							height={10.304}
							width={16}
							alt="Creditimg3"
							src="/creditcard.png"
						/>
					</InputWrapper>
					<div className="flex">
						<Input
							placeholder="MM / YY"
							className={`rounded-t-none rounded-r-none border-r-0 focus-within:z-30 focus-within:border-r`}
						/>
						<Input
							placeholder="CVC"
							className="rounded-t-none rounded-l-none"
						/>
					</div>
				</div>
				<div className="text-fg-tertiary text-xs font-normal">
					Hint text to help with input
				</div>
			</div>
		</div>
	)
}

export default CreditCardPreview
