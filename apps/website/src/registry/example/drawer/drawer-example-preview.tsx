import React from "react"
import {
	Bell,
	CircleUserRound,
	EllipsisVertical,
	File,
	Folder,
	ImageIcon,
	Mail,
	MessageSquare,
	PhoneCall,
	Search,
	Trash2,
	X,
} from "lucide-react"
import Image from "next/image"
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/registry/ui/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Button, IconButton } from "@/registry/ui/button"
import {
	Drawer,
	DrawerBody,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/registry/ui/drawer"

const contents = [
	{
		id: 1,
		trigger: (
			<span className="flex items-center gap-2.5">
				<CircleUserRound className="text-fg-secondary" size={16} />
				<span className="text-sm font-medium">Contact Info</span>
			</span>
		),
		content: (
			<div className="grid grid-cols-[190px_1fr] gap-y-3 text-sm leading-5">
				<span className="text-fg-secondary">Email</span>
				<span className="text-fg">alex.rivas@radian.io</span>
				<span className="text-fg-secondary">Phone</span>
				<span className="text-fg">+1 (555) 234-8890</span>
				<span className="text-fg-secondary">Address</span>
				<span className="text-fg">San Francisco, CA</span>
				<span className="text-fg-secondary">Joined at</span>
				<span className="text-fg">Jan 12, 2024</span>
			</div>
		),
	},
	{
		id: 2,
		trigger: (
			<span className="flex items-center gap-2.5">
				<File className="text-fg-secondary" size={16} />
				<span>Files</span>
			</span>
		),
		content: (
			<div className="flex flex-col gap-3 text-sm leading-5">
				<div className="flex items-center justify-between">
					<span className="text-fg">Product strategy.pdf</span>
					<span className="text-fg-secondary">2.4 MB</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Research notes.docx</span>
					<span className="text-fg-secondary">860 KB</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Brand assets.zip</span>
					<span className="text-fg-secondary">18 MB</span>
				</div>
			</div>
		),
	},
	{
		id: 3,
		trigger: (
			<span className="flex items-center gap-2.5">
				<Folder className="text-fg-secondary" size={16} />
				<span>Projects</span>
			</span>
		),
		content: (
			<div className="flex flex-col gap-3 text-sm leading-5">
				<div className="flex items-center justify-between">
					<span className="text-fg">Mobile onboarding</span>
					<span className="text-fg-secondary">Active</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Design system refresh</span>
					<span className="text-fg-secondary">In review</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Customer insights</span>
					<span className="text-fg-secondary">Draft</span>
				</div>
			</div>
		),
	},
	{
		id: 4,
		trigger: (
			<span className="flex items-center gap-2.5">
				<Bell className="text-fg-secondary" size={16} />
				<span>Notifications</span>
			</span>
		),
		content: (
			<div className="flex flex-col gap-3 text-sm leading-5">
				<div className="flex items-center justify-between">
					<span className="text-fg">Mentions</span>
					<span className="text-fg-secondary">On</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Project updates</span>
					<span className="text-fg-secondary">On</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">File activity</span>
					<span className="text-fg-secondary">Muted</span>
				</div>
			</div>
		),
	},
	{
		id: 5,
		trigger: (
			<span className="flex items-center gap-2.5">
				<ImageIcon className="text-fg-secondary" size={16} />
				<span>Media</span>
			</span>
		),
		content: (
			<div className="flex flex-col gap-3 text-sm leading-5">
				<div className="flex items-center justify-between">
					<span className="text-fg">Shared images</span>
					<span className="text-fg-secondary">18 files</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Screen recordings</span>
					<span className="text-fg-secondary">4 clips</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-fg">Design references</span>
					<span className="text-fg-secondary">7 links</span>
				</div>
			</div>
		),
	},
]

function DrawerExamplePreview() {
	return (
		<div className="flex items-center justify-center">
			<Drawer
				variant="default"
				direction="right"
				handle={false}
				backdrop="overlay">
				<DrawerTrigger>
					<Button>Open Trigger</Button>
				</DrawerTrigger>
				<DrawerContent className="p-0">
					<Image
						alt="Mountain landscape cover"
						className="h-30 w-full object-cover"
						height={120}
						src="/drawer-cover.png"
						width={460}
					/>
					<DrawerHeader className="relative flex flex-row items-center gap-5 pr-7.5 pl-5">
						<Avatar
							size="3xl"
							rounded="circle"
							className="bg-bg ring-bg absolute -top-8 size-20 overflow-hidden rounded-full ring-8">
							<AvatarImage src="/drawer-profile.png" alt="Alexia Rivas" />
							<AvatarFallback>AR</AvatarFallback>
						</Avatar>
						<div className="flex w-full items-center justify-end gap-1 sm:gap-5">
							<div className="flex flex-1 flex-col gap-1 pl-25">
								<DrawerTitle>Alexia Rivas</DrawerTitle>
								<DrawerDescription>Lead Product Designer</DrawerDescription>
							</div>
							<IconButton size="lg" color="neutral" variant="ghost">
								<EllipsisVertical />
							</IconButton>
						</div>
					</DrawerHeader>
					<DrawerBody className="flex w-full flex-col gap-6">
						<div className="grid grid-cols-4 gap-2 px-5">
							<Button aria-label="Call" className="w-full" size="lg">
								<PhoneCall />
							</Button>
							<Button
								aria-label="Message"
								className="w-full"
								color="neutral"
								variant="soft"
								size="lg">
								<MessageSquare />
							</Button>
							<Button
								aria-label="Email"
								className="w-full"
								color="neutral"
								variant="soft"
								size="lg">
								<Mail />
							</Button>
							<Button
								aria-label="Search"
								className="w-full"
								color="neutral"
								variant="soft"
								size="lg">
								<Search />
							</Button>
						</div>
						<div className="w-full">
							<Accordion
								type="single"
								variant="open"
								className="w-full"
								collapsible>
								{contents.map((item) => (
									<AccordionItem
										className="px-5"
										value={item.id.toString()}
										key={item.id}>
										<AccordionTrigger className="py-3">
											{item.trigger}
										</AccordionTrigger>
										<AccordionContent className="pt-0 pb-3">
											{item.content}
										</AccordionContent>
									</AccordionItem>
								))}
							</Accordion>
							<span className="hover:bg-fill1-alpha flex cursor-pointer items-center gap-2.5 border border-x-0 border-t border-b-0 px-5 py-3">
								<X className="text-error size-4" />
								<p className="text-sm font-medium">Block Alexia</p>
							</span>
							<span className="hover:bg-fill1-alpha flex cursor-pointer items-center gap-2.5 border border-x-0 border-t border-b px-5 py-3">
								<Trash2 className="text-error size-4" />
								<p className="text-sm font-medium">Delete Conversation</p>
							</span>
						</div>
					</DrawerBody>
				</DrawerContent>
			</Drawer>
		</div>
	)
}

export default DrawerExamplePreview
