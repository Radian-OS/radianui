"use client"

import React, { useMemo, useRef, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { IconSlot } from "@/registry/icon/icon-library"
import { Button } from "@/registry/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/registry/ui/field"
import { Input, InputWrapper } from "@/registry/ui/input"
import { Progress } from "@/registry/ui/progress"
import { Spinner } from "@/registry/ui/spinner"

const FormSchema = z
	.object({
		password: z
			.string()
			.min(8, "Password must be at least 8 characters long")
			.regex(/[a-z]/, "Password must contain at least one lowercase letter")
			.regex(/[A-Z]/, "Password must contain at least one uppercase letter")
			.regex(/\d/, "Password must contain at least one number"),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	})

const passwordSchema = z
	.string()
	.min(8, { message: "At least 8 characters" })
	.regex(/\d/, { message: "At least one number" })
	.regex(/[a-z]/, { message: "At least one lowercase letter" })
	.regex(/[A-Z]/, { message: "At least one uppercase letter" })

export default function NewPasswordForm() {
	const [isLoading, setIsLoading] = useState(false)

	const [showPassword, setShowPassword] = useState(false)
	const inputRef = useRef<HTMLInputElement>(null)

	function togglePasswordVisibility(e: React.MouseEvent) {
		e.preventDefault()
		e.stopPropagation()
		setShowPassword(!showPassword)
	}

	const IconComponent = showPassword ? (
		<IconSlot slot="eye" />
	) : (
		<IconSlot slot="eyeoff" />
	)

	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
	})

	const password = form.watch("password")

	const validation = useMemo(
		() => passwordSchema.safeParse(password),
		[password]
	)

	const errors = useMemo(() => {
		if (validation.success) return []
		return validation.error.issues.map((e) => e.message)
	}, [validation])

	const progress = useMemo(() => {
		const totalChecks = 4
		const passedChecks = totalChecks - errors.length
		return (passedChecks / totalChecks) * 100
	}, [errors])

	const isValid = (message: string) => !errors.includes(message)

	const onSubmit = (data: z.infer<typeof FormSchema>) => {
		console.log(data)
		setIsLoading(true)

		setTimeout(() => {
			setIsLoading(false)
			form.reset()
		}, 2000)
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)}>
			<FieldGroup className="gap-4">
				<Controller
					control={form.control}
					name="password"
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="toggle-visible-password">
								New password
							</FieldLabel>
							<InputWrapper>
								<Input
									{...field}
									id="toggle-visible-password"
									ref={inputRef}
									aria-invalid={fieldState.invalid}
									className="peer"
									type={showPassword ? "text" : "password"}
								/>
								{React.cloneElement(IconComponent, {
									className:
										"hover:text-fg peer-disabled:text-fg-disabled cursor-pointer peer-disabled:pointer-events-none",
									onMouseDown: togglePasswordVisibility,
								})}
							</InputWrapper>
							{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
						</Field>
					)}
				/>
				<Controller
					control={form.control}
					name="confirmPassword"
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="toggle-visible-confirm-password">
								Re-enter new password
							</FieldLabel>
							<div className="flex flex-col gap-4">
								<InputWrapper>
									<Input
										{...field}
										id="toggle-visible-confirm-password"
										ref={inputRef}
										aria-invalid={fieldState.invalid}
										className="peer"
										type={showPassword ? "text" : "password"}
									/>
									{React.cloneElement(IconComponent, {
										className:
											"hover:text-fg peer-disabled:text-fg-disabled cursor-pointer peer-disabled:pointer-events-none",
										onMouseDown: togglePasswordVisibility,
									})}
								</InputWrapper>
								<div className="body-13 flex w-full flex-col gap-1.5">
									<Progress value={progress} />
									<p className="text-sm font-semibold">
										Your Password must contain
									</p>
									{[
										"At least 8 characters",
										"At least one number",
										"At least one lowercase letter",
										"At least one uppercase letter",
									].map((label) => (
										<p
											key={label}
											className="text-fg-tertiary flex items-center gap-2">
											<IconSlot
												slot="check"
												className={`size-4 ${isValid(label) ? "text-success-text" : ""}`}
											/>
											{label}
										</p>
									))}
								</div>
							</div>
							{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
						</Field>
					)}
				/>
				<Button className="w-full" type="submit" disabled={isLoading}>
					{isLoading ? <Spinner variant="default" /> : "Reset password"}
				</Button>
			</FieldGroup>
		</form>
	)
}
