"use client"

import { useState } from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import Link from "next/link"
import { GithubIcon } from "@/components/home/block/components/github-icon"
import { GoogleIcon } from "@/components/home/block/components/google-icon"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"
import { Divider } from "@/registry/ui/divider"
import { Field, FieldGroup, FieldLabel } from "@/registry/ui/field"
import { Input, InputWrapper } from "@/registry/ui/input"
import Logo from "@/components/home/playground-logo"

interface SignupProps {
	fullScreen?: boolean
}

export default function Signup({ fullScreen = true }: SignupProps) {
	const [showPassword, setShowPassword] = useState(false)

	function togglePasswordVisibility(e: React.MouseEvent) {
		e.preventDefault()
		e.stopPropagation()
		setShowPassword(!showPassword)
	}

	const IconComponent = showPassword ? EyeOffIcon : EyeIcon

	return (
		<div
			className={cn("bg-bg flex items-center justify-center px-5", {
				"h-screen w-screen": fullScreen,
				"h-full w-full": !fullScreen,
			})}>
			<div className="bg-bg border-border flex w-100 rounded-2xl border px-5 py-6 sm:p-6">
				<div className="flex flex-1 flex-col gap-8">
					<div>
						<Logo />
					</div>
					<div className="flex flex-col gap-2">
						<span className="heading-5">Sign Up</span>
						<p className="text-fg-secondary text-sm">
							Already have an account?{" "}
							<Button variant="link" asChild color="primary">
								<Link href="#">Sign in</Link>
							</Button>
						</p>
					</div>

					<form>
						<div className="flex flex-col gap-8">
							<FieldGroup className="gap-4">
								<Field>
									<FieldLabel htmlFor="firstName">First Name</FieldLabel>
									<Input id="firstName" size="md" type="text" />
								</Field>

								<Field>
									<FieldLabel htmlFor="email">Email Address</FieldLabel>
									<Input id="email" size="md" type="email" />
								</Field>

								<Field>
									<FieldLabel htmlFor="password">Password</FieldLabel>
									<InputWrapper>
										<Input
											id="password"
											className="peer"
											type={showPassword ? "text" : "password"}
										/>
										<IconComponent
											className="hover:text-fg peer-disabled:text-fg-disabled cursor-pointer peer-disabled:pointer-events-none"
											onMouseDown={togglePasswordVisibility}
										/>
									</InputWrapper>
								</Field>
							</FieldGroup>

							<div className="flex flex-col gap-3">
								<Button className="w-full">Create account</Button>
								<p className="text-fg-secondary text-sm">
									By signing up, you agree to Radian&apos;s{" "}
									<Button color="info" variant="link">
										<Link href="#">Terms of Service</Link>
									</Button>{" "}
									and{" "}
									<Button color="info" variant="link">
										<Link href="#">Privacy Policy</Link>
									</Button>
								</p>
							</div>
						</div>
					</form>

					<div className="flex flex-1 flex-col gap-6">
						<div className="flex items-center gap-2">
							<Divider className="flex-1" />
							<span className="text-fg-tertiary text-sm font-medium whitespace-nowrap">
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
		</div>
	)
}
