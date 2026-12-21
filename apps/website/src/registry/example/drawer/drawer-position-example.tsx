import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react"
import { BillingDrawer } from "./drawer-variant-example"

export default function DrawerPositionExample() {
	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			<BillingDrawer
				direction="left"
				label={
					<>
						<ChevronLeft /> Left
					</>
				}
			/>
			<BillingDrawer
				direction="right"
				label={
					<>
						Right <ChevronRight />
					</>
				}
			/>
			<BillingDrawer
				direction="top"
				label={
					<>
						Top <ChevronUp />
					</>
				}
			/>
			<BillingDrawer
				direction="bottom"
				label={
					<>
						Bottom <ChevronDown />
					</>
				}
			/>
		</div>
	)
}
