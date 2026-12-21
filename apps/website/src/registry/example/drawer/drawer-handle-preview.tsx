import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react"
import { BillingDrawer } from "./drawer-variant-example"

export default function DrawerHandleExample() {
	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			<BillingDrawer
				direction="left"
				handle
				label={
					<>
						<ChevronLeft /> Left
					</>
				}
			/>
			<BillingDrawer
				direction="right"
				handle
				label={
					<>
						Right <ChevronRight />
					</>
				}
			/>
			<BillingDrawer
				direction="top"
				handle
				label={
					<>
						Top <ChevronUp />
					</>
				}
			/>
			<BillingDrawer
				direction="bottom"
				handle
				label={
					<>
						Bottom <ChevronDown />
					</>
				}
			/>
		</div>
	)
}
