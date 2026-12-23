import * as React from "react"
import { type VariantProps, cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Label, type LabelProps } from "@/registry/ui/label"

export type FieldSetProps = React.ComponentProps<"fieldset">

export type FieldLegendProps = React.ComponentProps<"legend"> & {
	variant?: "legend" | "label"
}

export type FieldGroupProps = React.ComponentProps<"div">

export type FieldProps = React.ComponentProps<"div"> &
	VariantProps<typeof fieldVariants>

export type FieldLabelProps = LabelProps

export type FieldDescriptionProps = React.ComponentProps<"p">

export type FieldErrorProps = React.ComponentProps<"div"> & {
	errors?: Array<{ message?: string } | undefined>
}

const fieldVariants = cva(
	"cn-field group/field data-[invalid=true]:text-error-text flex w-full gap-1.5",
	{
		variants: {
			orientation: {
				vertical: "flex-col [&>*:not([data-slot=field-label])]:w-full",
				horizontal:
					"flex-row items-center gap-2 [&>[data-slot=field-label]]:flex-auto",
			},
		},
		defaultVariants: {
			orientation: "vertical",
		},
	}
)

function FieldSet({ className, ...props }: FieldSetProps) {
	return (
		<fieldset
			data-slot="field-set"
			className={cn(
				"flex flex-col gap-5 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
				className
			)}
			{...props}
		/>
	)
}
FieldSet.displayName = "FieldSet"

function FieldLegend({
	className,
	variant = "legend",
	...props
}: FieldLegendProps) {
	return (
		<legend
			data-slot="field-legend"
			data-variant={variant}
			className={cn(
				"text-fg font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base [&+[data-slot=field-description]]:-mt-4",
				className
			)}
			{...props}
		/>
	)
}
FieldLegend.displayName = "FieldLegend"

function FieldGroup({ className, ...props }: FieldGroupProps) {
	return (
		<div
			data-slot="field-group"
			className={cn("group/field-group flex w-full flex-col gap-4", className)}
			{...props}
		/>
	)
}
FieldGroup.displayName = "FieldGroup"

function Field({ className, orientation = "vertical", ...props }: FieldProps) {
	return (
		<div
			role="group"
			data-slot="field"
			data-orientation={orientation}
			className={cn(fieldVariants({ orientation }), className)}
			{...props}
		/>
	)
}
Field.displayName = "Field"

function FieldLabel({ className, ...props }: FieldLabelProps) {
	return (
		<Label
			data-slot="field-label"
			className={cn(
				"text-fg group-has-[[aria-invalid=true]]/field:text-error-text group-data-[invalid=true]/field:text-error-text flex w-fit items-center gap-2 text-sm leading-snug font-medium select-none group-data-[disabled=true]/field:pointer-events-none group-data-[disabled=true]/field:opacity-50",
				className
			)}
			{...props}
		/>
	)
}
FieldLabel.displayName = "FieldLabel"

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
	return (
		<p
			data-slot="field-description"
			className={cn(
				"text-fg-secondary [&>a]:hover:text-primary text-xs leading-normal font-normal [&>a]:transition-colors [[data-slot=field-legend]+&]:text-sm",
				className
			)}
			{...props}
		/>
	)
}
FieldDescription.displayName = "FieldDescription"

function FieldError({
	className,
	children,
	errors,
	...props
}: FieldErrorProps) {
	const content = React.useMemo(() => {
		if (children) return children
		if (!errors?.length) return null

		const uniqueMessages = Array.from(
			new Set(
				errors
					.map((err) => err?.message)
					.filter((msg): msg is string => Boolean(msg))
			)
		)

		if (uniqueMessages.length === 0) return null
		if (uniqueMessages.length === 1) return uniqueMessages[0]

		return (
			<ul className="ml-4 flex list-disc flex-col gap-1">
				{uniqueMessages.map((msg) => (
					<li key={msg}>{msg}</li>
				))}
			</ul>
		)
	}, [children, errors])

	if (!content) return null

	return (
		<div
			role="alert"
			data-slot="field-error"
			className={cn("text-error-text text-xs font-normal", className)}
			{...props}>
			{content}
		</div>
	)
}
FieldError.displayName = "FieldError"

export {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
	fieldVariants,
}
