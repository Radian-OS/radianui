import { BillingDrawer } from "./drawer-variant-example"

export default function DrawerBackdropExample() {
	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			<BillingDrawer backdrop="overlay" label="Overlay" />
			<BillingDrawer backdrop="blur" label="Blur" />
			<BillingDrawer backdrop="transparent" label="Transparent" />
		</div>
	)
}
