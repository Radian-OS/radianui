import Image from "next/image"
import Link from "next/link"
import { GithubIcon } from "@/components/home/block/components/github-icon"
import { GoogleIcon } from "@/components/home/block/components/google-icon"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"
import { Checkbox } from "@/registry/ui/checkbox"
import { Divider } from "@/registry/ui/divider"
import { Field, FieldGroup, FieldLabel } from "@/registry/ui/field"
import { Input } from "@/registry/ui/input"
import Logo from "@/components/home/playground-logo"

interface SigninProps {
	fullScreen?: boolean
}

export default function Page({ fullScreen = true }: SigninProps) {
	return (
		<div
			className={cn("bg-bg flex", {
				"h-screen w-screen": fullScreen,
				"h-full w-full": !fullScreen,
			})}>
			<div className="flex h-full w-full">
				<div className="relative hidden h-full flex-1 md:block">
					<video
						className={`size-full object-cover`}
						poster="/media/background-2-homepage.jpg"
						autoPlay
						loop
						muted
						playsInline>
						<source
							src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/blocks/src/video/login-04.mp4"
							type="video/mp4"
						/>
					</video>
					<div className="bg-primary absolute inset-0 mix-blend-color" />
				</div>
				<div className="bg-bg flex h-full w-full flex-1 shrink-0 items-center justify-center p-5">
					<div className="flex w-90 flex-col gap-8">
						<div className="flex flex-1 flex-col gap-6">
							<div>
								<Logo />
							</div>
							<div className="flex flex-col gap-2">
								<span className="heading-5">Sign In</span>
								<p className="text-fg-secondary text-sm">
									Don&apos;t have an account?{" "}
									<Button variant="link" asChild color="primary">
										<Link href="#">Sign up</Link>
									</Button>
								</p>
							</div>
						</div>
						<form>
							<div className="flex flex-col gap-5">
								<FieldGroup className="gap-4">
									<Field>
										<FieldLabel htmlFor="email">Email Address</FieldLabel>
										<Input id="email" name="email" size="md" type="email" />
									</Field>
									<Field>
										<FieldLabel htmlFor="password">Password</FieldLabel>
										<Input
											id="password"
											name="password"
											size="md"
											type="password"
										/>
									</Field>
								</FieldGroup>
								<div className="flex items-center justify-between">
									<Field orientation="horizontal" className="w-auto">
										<Checkbox id="remember-me" name="rememberMe" />
										<FieldLabel
											htmlFor="remember-me"
											className="text-fg-secondary cursor-pointer font-normal">
											Remember me
										</FieldLabel>
									</Field>
									<Button variant="link" asChild color="primary">
										<Link href="#">Forgot Password?</Link>
									</Button>
								</div>
								<Button className="w-full">Sign In</Button>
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
		</div>
	)
}
