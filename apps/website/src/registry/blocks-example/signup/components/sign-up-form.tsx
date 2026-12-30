"use client"

import React, { useRef, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { IconSlot } from "@/registry/icon/icon-library"
import { Button } from "@/registry/ui/button"
import { Divider } from "@/registry/ui/divider"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/registry/ui/field"
import { Input, InputWrapper } from "@/registry/ui/input"
import { Spinner } from "@/registry/ui/spinner"
import { GithubIcon } from "./github-icon"
import { GoogleIcon } from "./google-icon"
import Logo from "./radian-logo"

const FormSchema = z
	.object({
		firstName: z.string(),
		lastName: z.string(),
		email: z.string(),
		password: z.string(),
	})
	.superRefine((data, ctx) => {
		// Validate first name first
		if (!data.firstName || data.firstName.trim().length === 0) {
			ctx.addIssue({
				code: "custom",
				message: "First name is required",
				path: ["firstName"],
			})
			return
		}

		// Validate last name
		if (!data.lastName || data.lastName.trim().length === 0) {
			ctx.addIssue({
				code: "custom",
				message: "Last name is required",
				path: ["lastName"],
			})
			return
		}

		// Validate email
		if (!data.email || data.email.trim().length === 0) {
			ctx.addIssue({
				code: "custom",
				message: "Email is required",
				path: ["email"],
			})
			return
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		if (!emailRegex.test(data.email)) {
			ctx.addIssue({
				code: "custom",
				message: "Please enter a valid email address",
				path: ["email"],
			})
			return
		}

		// Validate password (only if all above are valid)
		if (!data.password || data.password.trim().length === 0) {
			ctx.addIssue({
				code: "custom",
				message: "Password is required",
				path: ["password"],
			})
			return
		}

		if (data.password.length < 8) {
			ctx.addIssue({
				code: "custom",
				message: "Password must be at least 8 characters long",
				path: ["password"],
			})
			return
		}

		if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(data.password)) {
			ctx.addIssue({
				code: "custom",
				message:
					"Password must contain at least one uppercase letter, one lowercase letter, and one number",
				path: ["password"],
			})
		}
	})

export default function SignUpForm() {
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
		mode: "onSubmit",
		reValidateMode: "onChange",
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			password: "",
		},
	})

	const onSubmit = (data: z.infer<typeof FormSchema>) => {
		console.log(data)
		setIsLoading(true)

		setTimeout(() => {
			setIsLoading(false)
			form.reset()
		}, 2000)
	}

	return (
		<div className="bg-bg flex w-100">
			<div className="flex flex-1 flex-col gap-8">
				<div className="flex flex-1 flex-col gap-6">
					<div>
						<Logo />
					</div>
					<div className="flex flex-col gap-2">
						<h1 className="heading-5">Sign Up</h1>
						<p className="text-fg-secondary text-sm">
							Already have an account?{" "}
							<Button variant="link" asChild color="primary">
								<Link href="#">Sign in</Link>
							</Button>
						</p>
					</div>
				</div>

				<form onSubmit={form.handleSubmit(onSubmit)}>
					<div className="flex flex-col gap-5">
						<FieldGroup className="gap-4">
							<div className="flex gap-4">
								<Controller
									control={form.control}
									name="firstName"
									render={({ field, fieldState }) => (
										<Field className="flex-1" data-invalid={fieldState.invalid}>
											<FieldLabel htmlFor="signup-first-name">
												First Name
											</FieldLabel>
											<Input
												id="signup-first-name"
												size="md"
												type="text"
												aria-invalid={fieldState.invalid}
												{...field}
											/>
											{fieldState.invalid && (
												<FieldError errors={[fieldState.error]} />
											)}
										</Field>
									)}
								/>
								<Controller
									control={form.control}
									name="lastName"
									render={({ field, fieldState }) => (
										<Field className="flex-1" data-invalid={fieldState.invalid}>
											<FieldLabel htmlFor="signup-last-name">
												Last Name
											</FieldLabel>
											<Input
												id="signup-last-name"
												size="md"
												type="text"
												aria-invalid={fieldState.invalid}
												{...field}
											/>
											{fieldState.invalid && (
												<FieldError errors={[fieldState.error]} />
											)}
										</Field>
									)}
								/>
							</div>
							<Controller
								control={form.control}
								name="email"
								render={({ field, fieldState }) => (
									<Field data-invalid={fieldState.invalid}>
										<FieldLabel htmlFor="signup-email">
											Email Address
										</FieldLabel>
										<Input
											id="signup-email"
											size="md"
											type="email"
											aria-invalid={fieldState.invalid}
											{...field}
										/>
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
								)}
							/>
							<Controller
								control={form.control}
								name="password"
								render={({ field, fieldState }) => (
									<Field data-invalid={fieldState.invalid}>
										<FieldLabel htmlFor="signup-password">Password</FieldLabel>
										<InputWrapper>
											<Input
												{...field}
												id="signup-password"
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
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
								)}
							/>
						</FieldGroup>
						<div className="flex flex-col gap-4">
							<Button className="w-full" type="submit" disabled={isLoading}>
								{isLoading ? <Spinner variant="default" /> : "Create account"}
							</Button>
							<p className="text-fg-secondary text-[13px]">
								By signing up, you agree to Radian&apos;s{" "}
								<Button variant="link" asChild color="primary">
									<Link href="#" className="text-[13px]">
										Terms of Service
									</Link>
								</Button>{" "}
								and{" "}
								<Button variant="link" asChild color="primary">
									<Link href="#" className="text-[13px]">
										Privacy Policy
									</Link>
								</Button>
							</p>
						</div>
					</div>
				</form>
				<div className="flex flex-1 flex-col gap-6">
					<div className="flex items-center gap-2">
						<Divider className="flex-1" />
						<span className="text-fg-secondary text-sm font-medium whitespace-nowrap">
							Or continue with
						</span>
						<Divider className="flex-1" />
					</div>
					<div className="flex gap-3">
						<Button
							variant="outline"
							color="neutral"
							className="text-fg-secondary w-full">
							<GoogleIcon />
							Google
						</Button>
						<Button
							variant="outline"
							color="neutral"
							className="text-fg-secondary w-full">
							<GithubIcon />
							Github
						</Button>
					</div>
				</div>
			</div>
		</div>
	)
}
