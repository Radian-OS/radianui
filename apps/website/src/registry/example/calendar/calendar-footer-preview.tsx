import { Button } from "@/registry/ui/button"
import { Calendar } from "@/registry/ui/calendar"

const FooterCalendarPreview = () => {
	return (
		<div className="border-alpha bg-elevation-level1 overflow-hidden rounded-xl border">
			<Calendar
				mode="single"
				className="rounded-none border-0 bg-transparent p-3 pb-2 shadow-none"
			/>
			<div className="border-border flex justify-end gap-2 border-t p-3">
				<Button variant="outline" color="neutral">
					Cancel
				</Button>
				<Button>Apply</Button>
			</div>
		</div>
	)
}

export default FooterCalendarPreview
