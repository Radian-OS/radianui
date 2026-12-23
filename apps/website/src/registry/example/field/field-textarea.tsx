import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldSet,
} from "@/registry/ui/field"
import { TextArea } from "@/registry/ui/text-area"

export default function FieldTextarea() {
	return (
		<FieldSet className="w-full max-w-xs">
			<FieldGroup>
				<Field>
					<FieldLabel htmlFor="feedback">Feedback</FieldLabel>
					<TextArea
						id="feedback"
						placeholder="Your feedback helps us improve..."
						rows={4}
					/>
					<FieldDescription>
						Share your thoughts about our service.
					</FieldDescription>
				</Field>
			</FieldGroup>
		</FieldSet>
	)
}
