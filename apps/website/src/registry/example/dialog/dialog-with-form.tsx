"use client"

import React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
	Check,
	CheckCircle,
	ImagePlus,
	Link,
	MoreVertical,
	Trash2,
} from "lucide-react"
import Image from "next/image"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import z from "zod"
import { Alert, AlertIcon, AlertTitle } from "@/registry/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Button, IconButton } from "@/registry/ui/button"
import {
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/registry/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/registry/ui/field"
import { Input, InputAddon, InputGroup } from "@/registry/ui/input"
import { TextArea } from "@/registry/ui/text-area"

const FormSchema = z.object({
	fullName: z.string().min(1, "Full name is required"),
	username: z.string().min(1, "Username is required"),
	website: z.string().min(1, "Website is required"),
	description: z.string().optional(),
})

export default function DialogWithForm() {
	const form = useForm<z.infer<typeof FormSchema>>({
		resolver: zodResolver(FormSchema),
		defaultValues: {
			fullName: "Alexa",
			username: "alexa_designer_123",
			website: "alexarivas",
			description:
				"Hey, I am Alexa, a User Experience Designer who loves turning ideas into amazing websites!",
		},
	})

	function onSubmit() {
		toast.custom(
			(t) => (
				<Alert
					variant="strong"
					color="success"
					onClose={() => toast.dismiss(t)}>
					<AlertIcon>
						<CheckCircle />
					</AlertIcon>
					<AlertTitle>Profile updated successfully</AlertTitle>
				</Alert>
			),
			{ duration: 5000 }
		)
	}

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline" color="neutral">
					Edit Profile
				</Button>
			</DialogTrigger>
			<DialogContent className="w-125">
				<DialogHeader>
					<DialogTitle>Edit Profile</DialogTitle>
				</DialogHeader>

				<form onSubmit={form.handleSubmit(onSubmit)}>
					{/* Banner */}
					<div className="relative h-27 w-full">
						<Image
							src="/dialog-bg.png"
							alt="Profile banner"
							fill
							sizes="(max-width: 532px) calc(100vw - 32px), 500px"
							className="absolute inset-0 object-cover"
						/>
						<div className="absolute inset-0 flex items-center justify-center gap-2">
							<IconButton className="bg-fill4-alpha hover:bg-fill4-alpha rounded-full">
								<ImagePlus className="text-white" />
							</IconButton>
							<IconButton className="bg-fill4-alpha hover:bg-fill4-alpha rounded-full">
								<Trash2 className="text-white" />
							</IconButton>
						</div>

						{/* Avatar */}
						<div className="absolute bottom-0 left-5 translate-y-1/2">
							<Avatar
								rounded="square"
								size="3xl"
								className="ring-bg ring-offset-bg z-10 rounded-2xl ring-2 ring-offset-2">
								<AvatarImage src="/media/female-3.jpg" />
								<AvatarFallback>CH</AvatarFallback>
							</Avatar>
							<div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl transition-opacity">
								<IconButton className="bg-fill4-alpha hover:bg-fill4-alpha rounded-full opacity-0 hover:opacity-100">
									<ImagePlus className="text-white" />
								</IconButton>
							</div>
						</div>
					</div>
					<DialogBody className="flex flex-col gap-5 pt-14">
						{/* Profile info */}
						<div className="flex flex-col gap-4">
							<div className="flex items-center justify-between">
								<div className="flex flex-col gap-0.5">
									<div className="flex items-center gap-2">
										<span className="text-fg text-base font-medium">
											Alexa Rivas
										</span>
										<Image src="/gb.png" alt="UK" width={24} height={16} />
									</div>
									<span className="text-fg-secondary text-sm">
										alexa@radian.com
									</span>
								</div>
								<IconButton type="button" variant="ghost" color="neutral">
									<MoreVertical />
								</IconButton>
							</div>

							{/* Action buttons */}
							<div className="flex gap-2">
								<Button type="button" variant="outline" color="neutral">
									<Link className="size-3.5" />
									Copy link
								</Button>
								<Button type="button" variant="outline" color="neutral">
									View profile
								</Button>
							</div>
						</div>

						{/* Full name + Username row */}
						<div className="grid grid-cols-2 gap-4">
							<Controller
								control={form.control}
								name="fullName"
								render={({ field, fieldState }) => (
									<Field data-invalid={fieldState.invalid}>
										<FieldLabel htmlFor="profile-full-name">
											Full name
										</FieldLabel>
										<Input
											id="profile-full-name"
											aria-invalid={fieldState.invalid}
											placeholder="Full name"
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
								name="username"
								render={({ field, fieldState }) => (
									<Field data-invalid={fieldState.invalid}>
										<FieldLabel htmlFor="profile-username">Username</FieldLabel>
										<Input
											id="profile-username"
											aria-invalid={fieldState.invalid}
											placeholder="Username"
											{...field}
										/>
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
								)}
							/>
						</div>

						{/* Website */}
						<Controller
							control={form.control}
							name="website"
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="profile-website">Website</FieldLabel>
									<InputGroup className="w-full">
										<InputAddon>radian.com//</InputAddon>
										<Input
											id="profile-website"
											aria-invalid={fieldState.invalid}
											placeholder="yourhandle"
											{...field}
										/>
										<InputAddon mode="icon">
											<Check className="size-4" />
										</InputAddon>
									</InputGroup>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>

						{/* Description */}
						<Controller
							control={form.control}
							name="description"
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="profile-description">
										Description
									</FieldLabel>
									<TextArea
										id="profile-description"
										aria-invalid={fieldState.invalid}
										placeholder="Tell us about yourself"
										rows={3}
										{...field}
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
					</DialogBody>

					<DialogFooter className="mt-3">
						<DialogClose asChild>
							<Button type="button" color="neutral" variant="outline">
								Cancel
							</Button>
						</DialogClose>
						<Button type="submit" variant="strong">
							Update profile
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
