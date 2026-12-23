import {
	Field,
	FieldContent,
	FieldDescription,
	FieldLabel,
} from "@/registry/ui/field"
import { Switch } from "@/registry/ui/switch"

export default function FieldHorizontal() {
	return (
		<div className="w-full max-w-sm">
			<Field orientation="horizontal">
				<FieldContent>
					<FieldLabel htmlFor="field-notifications">
						Email Notifications
					</FieldLabel>
					<FieldDescription>
						Receive weekly summaries and security alerts.
					</FieldDescription>
				</FieldContent>
				<Switch id="field-notifications" defaultChecked />
			</Field>
		</div>
	)
}
