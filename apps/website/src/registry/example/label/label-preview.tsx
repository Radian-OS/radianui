import { Input } from "@/registry/ui/input"
import { Label } from "@/registry/ui/label"

export default function LabelPreview() {
	return (
		<div className="flex w-80 flex-col gap-1.5">
			<Label htmlFor="username">First Name</Label>
			<Input className="w-full" id="username" placeholder="Enter first name" />
		</div>
	)
}
