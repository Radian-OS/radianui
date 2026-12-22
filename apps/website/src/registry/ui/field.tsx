"use client"

import * as React from "react"
import { type VariantProps, cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Divider } from "@/registry/ui/divider"
import { Label, type LabelProps } from "@/registry/ui/label"

export type FieldSetProps = React.ComponentProps<"fieldset">

export type FieldLegendProps = React.ComponentProps<"legend"> & {
	variant?: "legend" | "label"
}

export type FieldGroupProps = React.ComponentProps<"div">

export type FieldProps = React.ComponentProps<"div"> &
	VariantProps<typeof fieldVariants>

export type FieldContentProps = React.ComponentProps<"div">

export type FieldLabelProps = LabelProps

export type FieldTitleProps = React.ComponentProps<"div">

export type FieldDescriptionProps = React.ComponentProps<"p">

export type FieldSeparatorProps = React.ComponentProps<"div"> & {
	children?: React.ReactNode
}

export type FieldErrorProps = React.ComponentProps<"div"> & {
	errors?: Array<{ message?: string } | undefined>
}

function FieldSet({ className, ...props }: FieldSetProps) {
	return (
		<fieldset
			data-slot="field-set"
			className={cn(
				"flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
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
				"text-fg mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base",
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
			className={cn(
				"group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
				className
			)}
			{...props}
		/>
	)
}
FieldGroup.displayName = "FieldGroup"

const fieldVariants = cva(
	"cn-field group/field data-[invalid=true]:text-error-text flex w-full gap-2",
	{
		variants: {
			orientation: {
				vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
				horizontal:
					"flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
				responsive:
					"flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
			},
		},
		defaultVariants: {
			orientation: "vertical",
		},
	}
)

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

function FieldContent({ className, ...props }: FieldContentProps) {
	return (
		<div
			data-slot="field-content"
			className={cn(
				"group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
				className
			)}
			{...props}
		/>
	)
}
FieldContent.displayName = "FieldContent"

function FieldLabel({ className, ...props }: FieldLabelProps) {
	return (
		<Label
			data-slot="field-label"
			className={cn(
				"group/field-label peer/field-label text-fg has-data-checked:border-primary-border has-data-checked:bg-primary-accent has-[>[data-slot=field]]:border-border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-fill1-alpha has-[>[data-slot=field]]:has-[:focus-visible]:border-primary has-[>[data-slot=field]]:has-[:focus-visible]:ring-primary-focus flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 *:data-[slot=field]:p-2.5",
				"has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
				className
			)}
			{...props}
		/>
	)
}
FieldLabel.displayName = "FieldLabel"

function FieldTitle({ className, ...props }: FieldTitleProps) {
	return (
		<div
			data-slot="field-label"
			className={cn(
				"text-fg flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
				className
			)}
			{...props}
		/>
	)
}
FieldTitle.displayName = "FieldTitle"

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
	return (
		<p
			data-slot="field-description"
			className={cn(
				"text-fg-secondary text-left text-sm leading-normal font-normal group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5",
				"last:mt-0 nth-last-2:-mt-1",
				"[&>a:hover]:text-primary [&>a]:transition-colors",
				className
			)}
			{...props}
		/>
	)
}
FieldDescription.displayName = "FieldDescription"

function FieldSeparator({
	children,
	className,
	...props
}: FieldSeparatorProps) {
	return (
		<div
			data-slot="field-separator"
			data-content={!!children}
			className={cn(
				"relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
				className
			)}
			{...props}>
			<Divider className="absolute inset-0 top-1/2" />
			{children && (
				<span
					className="bg-bg text-fg-secondary relative mx-auto block w-fit px-2"
					data-slot="field-separator-content">
					{children}
				</span>
			)}
		</div>
	)
}
FieldSeparator.displayName = "FieldSeparator"

function FieldError({
	className,
	children,
	errors,
	...props
}: FieldErrorProps) {
	const content = React.useMemo(() => {
		if (children) {
			return children
		}

		if (!errors?.length) {
			return null
		}

		const uniqueErrors = [
			...new Map(errors.map((error) => [error?.message, error])).values(),
		]

		if (uniqueErrors?.length == 1) {
			return uniqueErrors[0]?.message
		}

		return (
			<ul className="ml-4 flex list-disc flex-col gap-1">
				{uniqueErrors.map(
					(error, index) =>
						error?.message && <li key={index}>{error.message}</li>
				)}
			</ul>
		)
	}, [children, errors])

	if (!content) {
		return null
	}

	return (
		<div
			role="alert"
			data-slot="field-error"
			className={cn("text-error-text text-sm font-normal", className)}
			{...props}>
			{content}
		</div>
	)
}
FieldError.displayName = "FieldError"

export {
	Field,
	FieldContent,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
	FieldTitle,
	fieldVariants,
}
