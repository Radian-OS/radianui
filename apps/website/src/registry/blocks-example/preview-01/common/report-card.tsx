import React from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/registry/ui/field"
import { Input } from "@/components/ui/input"
import { TextArea } from "@/components/ui/text-area"

const ReportCard = () => {
	return (
		<div className="bg-bg border-border flex w-full flex-col gap-4 rounded-2xl border p-5">
			<span>
				<p className="text-fg text-base font-medium">Report an issue</p>
				<p className="text-fg-secondary text-sm font-normal">
					What area are you having problems with?
				</p>
			</span>
			<FieldGroup>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Field>
						<FieldLabel htmlFor="report-area">Area</FieldLabel>
						<Input id="report-area" placeholder="Billing" />
					</Field>
					<Field>
						<FieldLabel htmlFor="report-security">Security Level</FieldLabel>
						<Input id="report-security" placeholder="Severity 2" />
					</Field>
				</div>
				<Field>
					<FieldLabel htmlFor="report-description">Description</FieldLabel>
					<TextArea
						id="report-description"
						rows={4}
						placeholder="Please include all information relevant to your issue."
					/>
				</Field>
			</FieldGroup>
			<span className="flex justify-end gap-2">
				<Button variant="outline" color="neutral">
					Cancel
				</Button>
				<Button>Submit</Button>
			</span>
		</div>
	)
}

export default ReportCard
