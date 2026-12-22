import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
} from "@/registry/ui/field"
import { Input } from "@/registry/ui/input"

export default function FieldPreview() {
	return (
		<div className="w-full max-w-sm">
			<FieldSet>
				<FieldLegend>Profile</FieldLegend>
				<FieldDescription>
					Manage your public account details and contact email.
				</FieldDescription>
				<FieldGroup>
					<Field>
						<FieldLabel htmlFor="field-username">Username</FieldLabel>
						<Input id="field-username" placeholder="radian_user" />
						<FieldDescription>
							This is your public display handle.
						</FieldDescription>
					</Field>
					<FieldSeparator>or</FieldSeparator>
					<Field data-invalid="true">
						<FieldLabel htmlFor="field-email">Work Email</FieldLabel>
						<Input
							id="field-email"
							type="email"
							aria-invalid="true"
							defaultValue="invalid-email"
						/>
						<FieldError errors={[{ message: "Enter a valid work email." }]} />
					</Field>
				</FieldGroup>
			</FieldSet>
		</div>
	)
}
