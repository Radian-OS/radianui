"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { createIconSlot } from "@/registry/icon/icon-library"
import {
	Alert,
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	AlertToolbar,
} from "@/registry/ui/alert"

const BadgeCheck = createIconSlot("badge-check")
const CheckCircle2 = createIconSlot("check-square")
const ChevronDown = createIconSlot("down")
const FolderCog = createIconSlot("cog")
const FolderOpen = createIconSlot("folder-open")
const Home = createIconSlot("home")
const LifeBuoy = createIconSlot("lifebuoy")
const LogOut = createIconSlot("logout")
const MoreHorizontal = createIconSlot("threeDot")
const Plus = createIconSlot("plus")
const Search = createIconSlot("search")
const Settings = createIconSlot("setting")
const Sparkles = createIconSlot("sparkles")
const Star = createIconSlot("star")
const Trash2 = createIconSlot("trash")
const Upload = createIconSlot("upload")
const UserCog = createIconSlot("user")
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Badge } from "@/registry/ui/badge"
import { Button, CompactButton } from "@/registry/ui/button"
import { Card } from "@/registry/ui/card"
import { Divider } from "@/registry/ui/divider"
import { Input } from "@/registry/ui/input"
import { OTPField, OTPHiddenInput, OTPInput } from "@/registry/ui/otp-field"
import {
	Sidebar,
	SidebarCollapsible,
	SidebarCollapsibleContent,
	SidebarCollapsibleTrigger,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarSeparator,
} from "@/registry/ui/sidebar"

const KAELIN_IMAGES = [
	{ id: 1, src: "/media/background-1.png", alt: "Lush mountain valley" },
	{ id: 2, src: "/media/background-2.jpg", alt: "Abstract gradient ribbons" },
	{ id: 3, src: "/media/background-3.png", alt: "Coastal cliffs and sky" },
] as const

const CLOUD_NAV_ITEMS = [
	{ label: "Home", icon: Home },
	{ label: "Search", icon: Search },
	{ label: "All Files", icon: FolderOpen },
	{ label: "Favorites", icon: Star },
	{ label: "Trash", icon: Trash2 },
] as const

const SPRING_SNAPPY = { type: "spring", stiffness: 520, damping: 36 } as const

type FavouriteFile = {
	label: string
	kind: "PDF" | "DOC"
}

type FavouriteFolder = {
	id: string
	name: string
	files: readonly FavouriteFile[]
}

const INITIAL_FAVOURITE_FOLDERS: readonly FavouriteFolder[] = [
	{
		id: "mage-icons",
		name: "Mage Icons New Version",
		files: [
			{ label: "Release Notes", kind: "PDF" },
			{ label: "SVG Export Specs", kind: "DOC" },
			{ label: "Stroke Weights", kind: "DOC" },
		],
	},
	{
		id: "icon-guidelines",
		name: "Icon Guidelines",
		files: [
			{ label: "Spec Sheet", kind: "PDF" },
			{ label: "Arrow up and down", kind: "DOC" },
			{ label: "Spacing Rules", kind: "DOC" },
		],
	},
	{
		id: "mcp-documents",
		name: "MCP Documents",
		files: [
			{ label: "Server Config", kind: "DOC" },
			{ label: "Tool Schemas", kind: "PDF" },
			{ label: "Auth Flow", kind: "DOC" },
		],
	},
]

const FOLDER_PATH =
	"M12 11.3333C12.3536 11.3333 12.6928 11.1929 12.9428 10.9428C13.1929 10.6928 13.3333 10.3536 13.3333 10V3.33333C13.3333 2.97971 13.1929 2.64057 12.9428 2.39052C12.6928 2.14048 12.3536 2 12 2H6.73333C6.51034 2.00219 6.29036 1.94841 6.09353 1.84359C5.8967 1.73877 5.72931 1.58625 5.60667 1.4L5.06667 0.6C4.94526 0.415647 4.77998 0.264319 4.58567 0.159598C4.39135 0.0548759 4.17407 3.63476e-05 3.95333 0H1.33333C0.979711 0 0.640573 0.140476 0.390524 0.390524C0.140476 0.640573 0 0.979711 0 1.33333V10C0 10.3536 0.140476 10.6928 0.390524 10.9428C0.640573 11.1929 0.979711 11.3333 1.33333 11.3333H12Z"

function FolderIcon({ className }: { className?: string }) {
	const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
	const shapeId = `${id}-shape`
	const maskId = `${id}-mask`
	const gradientId = `${id}-gradient`

	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="14"
			height="12"
			viewBox="0 0 14 12"
			fill="none"
			aria-hidden="true"
			className={className}>
			<use href={`#${shapeId}`} fill={`url(#${gradientId})`} />
			<mask id={maskId} fill="white">
				<use href={`#${shapeId}`} />
			</mask>
			<path
				d={FOLDER_PATH}
				strokeWidth="1.33333"
				stroke="#FFAA00"
				mask={`url(#${maskId})`}
			/>
			<defs>
				<linearGradient
					id={gradientId}
					x1="1.91865"
					y1="-2.21716"
					x2="15.2078"
					y2="6.48886"
					gradientUnits="userSpaceOnUse">
					<stop stopColor="#FFE69D" />
					<stop offset="1" stopColor="#FFC321" />
				</linearGradient>
				<path id={shapeId} d={FOLDER_PATH} />
			</defs>
		</svg>
	)
}

export function PdfIcon({ className }: { className?: string }) {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 16 16"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
			className={className}>
			<path
				d="M6.21203 0H10.4179L15.332 4.91146V13.12C15.332 14.7106 14.0426 16 12.452 16H6.21203C4.62145 16 3.33203 14.7106 3.33203 13.12V2.88C3.33203 1.28942 4.62145 0 6.21203 0Z"
				fill="#F0F0F0"
			/>
			<path
				d="M10.418 0L15.3321 4.91146H12.018C11.1343 4.91146 10.418 4.19511 10.418 3.31146V0Z"
				fill="#E0E0E0"
			/>
			<rect y="7.81152" width="13.2" height="7.2" rx="1.6" fill="#F53D3D" />
			<path
				d="M1.94588 12.9111V9.42022H3.25497C3.52315 9.42022 3.74815 9.47022 3.92997 9.57022C4.11293 9.67022 4.25099 9.80772 4.34418 9.98272C4.43849 10.1566 4.48565 10.3543 4.48565 10.5759C4.48565 10.7998 4.43849 10.9986 4.34418 11.1725C4.24986 11.3464 4.11065 11.4833 3.92656 11.5833C3.74247 11.6822 3.51577 11.7316 3.24645 11.7316H2.37884V11.2117H3.16122C3.31804 11.2117 3.44645 11.1844 3.54645 11.1299C3.64645 11.0753 3.72031 11.0003 3.76804 10.9049C3.8169 10.8094 3.84134 10.6998 3.84134 10.5759C3.84134 10.452 3.8169 10.343 3.76804 10.2486C3.72031 10.1543 3.64588 10.081 3.54474 10.0287C3.44474 9.97534 3.31577 9.94863 3.15781 9.94863H2.57827V12.9111H1.94588ZM6.2179 12.9111H5.03494V9.42022H6.24176C6.58835 9.42022 6.88608 9.49011 7.13494 9.62988C7.38494 9.76852 7.57699 9.96795 7.71108 10.2282C7.84517 10.4884 7.91222 10.7998 7.91222 11.1623C7.91222 11.5259 7.8446 11.8384 7.70938 12.0998C7.57528 12.3611 7.38153 12.5617 7.12813 12.7015C6.87585 12.8412 6.57244 12.9111 6.2179 12.9111ZM5.66733 12.364H6.18722C6.4304 12.364 6.63324 12.3197 6.79574 12.231C6.95824 12.1412 7.0804 12.0077 7.16222 11.8305C7.24403 11.652 7.28494 11.4293 7.28494 11.1623C7.28494 10.8952 7.24403 10.6736 7.16222 10.4975C7.0804 10.3202 6.95938 10.1878 6.79915 10.1003C6.64006 10.0117 6.44233 9.96738 6.20597 9.96738H5.66733V12.364ZM8.51307 12.9111V9.42022H10.7494V9.95034H9.14545V10.8981H10.596V11.4282H9.14545V12.9111H8.51307Z"
				fill="white"
			/>
		</svg>
	)
}

function DocIcon({ className }: { className?: string }) {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 16 16"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
			className={className}>
			<path
				d="M6.21203 0H10.4179L15.332 4.91146V13.12C15.332 14.7106 14.0426 16 12.452 16H6.21203C4.62145 16 3.33203 14.7106 3.33203 13.12V2.88C3.33203 1.28942 4.62145 0 6.21203 0Z"
				fill="#F0F0F0"
			/>
			<path
				d="M10.418 0L15.3321 4.91146H12.018C11.1343 4.91146 10.418 4.19511 10.418 3.31146V0Z"
				fill="#E0E0E0"
			/>
			<rect y="7.81152" width="14.2" height="7.2" rx="1.6" fill="#067FF9" />
			<path
				d="M3.12884 12.9111H1.94588V9.42022H3.1527C3.49929 9.42022 3.79702 9.49011 4.04588 9.62988C4.29588 9.76852 4.48793 9.96795 4.62202 10.2282C4.75611 10.4884 4.82315 10.7998 4.82315 11.1623C4.82315 11.5259 4.75554 11.8384 4.62031 12.0998C4.48622 12.3611 4.29247 12.5617 4.03906 12.7015C3.78679 12.8412 3.48338 12.9111 3.12884 12.9111ZM2.57827 12.364H3.09815C3.34134 12.364 3.54418 12.3197 3.70668 12.231C3.86918 12.1412 3.99134 12.0077 4.07315 11.8305C4.15497 11.652 4.19588 11.4293 4.19588 11.1623C4.19588 10.8952 4.15497 10.6736 4.07315 10.4975C3.99134 10.3202 3.87031 10.1878 3.71009 10.1003C3.55099 10.0117 3.35327 9.96738 3.1169 9.96738H2.57827V12.364ZM8.54332 11.1657C8.54332 11.5418 8.47287 11.864 8.33196 12.1322C8.19219 12.3992 8.00128 12.6037 7.75923 12.7458C7.51832 12.8878 7.24503 12.9589 6.93935 12.9589C6.63367 12.9589 6.3598 12.8878 6.11776 12.7458C5.87685 12.6026 5.68594 12.3975 5.54503 12.1305C5.40526 11.8623 5.33537 11.5407 5.33537 11.1657C5.33537 10.7895 5.40526 10.468 5.54503 10.2009C5.68594 9.93272 5.87685 9.72761 6.11776 9.58556C6.3598 9.44352 6.63367 9.3725 6.93935 9.3725C7.24503 9.3725 7.51832 9.44352 7.75923 9.58556C8.00128 9.72761 8.19219 9.93272 8.33196 10.2009C8.47287 10.468 8.54332 10.7895 8.54332 11.1657ZM7.90753 11.1657C7.90753 10.9009 7.86605 10.6776 7.7831 10.4958C7.70128 10.3128 7.58764 10.1748 7.44219 10.0816C7.29673 9.98727 7.12912 9.94011 6.93935 9.94011C6.74957 9.94011 6.58196 9.98727 6.43651 10.0816C6.29105 10.1748 6.17685 10.3128 6.09389 10.4958C6.01207 10.6776 5.97116 10.9009 5.97116 11.1657C5.97116 11.4305 6.01207 11.6543 6.09389 11.8373C6.17685 12.0191 6.29105 12.1572 6.43651 12.2515C6.58196 12.3447 6.74957 12.3912 6.93935 12.3912C7.12912 12.3912 7.29673 12.3447 7.44219 12.2515C7.58764 12.1572 7.70128 12.0191 7.7831 11.8373C7.86605 11.6543 7.90753 11.4305 7.90753 11.1657ZM12.1293 10.5981H11.4918C11.4736 10.4935 11.4401 10.4009 11.3912 10.3202C11.3423 10.2384 11.2815 10.1691 11.2088 10.1123C11.1361 10.0555 11.0531 10.0128 10.9599 9.98443C10.8679 9.95488 10.7685 9.94011 10.6616 9.94011C10.4719 9.94011 10.3037 9.98784 10.1571 10.0833C10.0105 10.1776 9.89574 10.3162 9.81278 10.4992C9.72983 10.681 9.68835 10.9032 9.68835 11.1657C9.68835 11.4327 9.72983 11.6577 9.81278 11.8407C9.89688 12.0225 10.0116 12.16 10.1571 12.2532C10.3037 12.3452 10.4713 12.3912 10.6599 12.3912C10.7645 12.3912 10.8622 12.3776 10.9531 12.3503C11.0452 12.3219 11.1276 12.2805 11.2003 12.2259C11.2741 12.1714 11.3361 12.1043 11.3861 12.0248C11.4372 11.9452 11.4724 11.8543 11.4918 11.752L12.1293 11.7555C12.1054 11.9214 12.0537 12.077 11.9741 12.2225C11.8957 12.368 11.7929 12.4964 11.6656 12.6077C11.5384 12.718 11.3895 12.8043 11.219 12.8668C11.0486 12.9282 10.8594 12.9589 10.6514 12.9589C10.3446 12.9589 10.0707 12.8878 9.82983 12.7458C9.58892 12.6037 9.39915 12.3986 9.26051 12.1305C9.12187 11.8623 9.05256 11.5407 9.05256 11.1657C9.05256 10.7895 9.12244 10.468 9.26222 10.2009C9.40199 9.93272 9.59233 9.72761 9.83324 9.58556C10.0741 9.44352 10.3469 9.3725 10.6514 9.3725C10.8457 9.3725 11.0264 9.39977 11.1935 9.45431C11.3605 9.50886 11.5094 9.58897 11.6401 9.69466C11.7707 9.7992 11.8781 9.92761 11.9622 10.0799C12.0474 10.231 12.1031 10.4037 12.1293 10.5981Z"
				fill="white"
			/>
		</svg>
	)
}

export function UserProfileMenuCard() {
	return (
		<Card className="border-soft w-full gap-0 p-1.5 shadow-none">
			<div className="flex items-center gap-2.5 p-2.5">
				<Avatar size="md" rounded="circle">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/5.png"
						alt="William Jamey"
					/>
					<AvatarFallback>WJ</AvatarFallback>
				</Avatar>
				<div className="min-w-0 flex-1">
					<p className="text-fg truncate text-sm font-medium">William Jamey</p>
					<p className="text-fg-tertiary truncate text-xs">
						william@radian.com
					</p>
				</div>
				<Badge variant="strong" color="primary" size="sm">
					PRO
				</Badge>
			</div>

			<Divider />

			<div className="flex items-center justify-between gap-2 p-2.5">
				<div className="min-w-0">
					<p className="text-fg text-sm font-medium">Account Storage</p>
					<p className="text-fg-tertiary text-xs">
						Your account has 2GB storage
					</p>
				</div>
				<Button variant="outline" color="neutral" size="xs">
					Manage
				</Button>
			</div>

			<Divider />

			<div className="space-y-0.5 py-1.5">
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<Settings />
					<span>Settings</span>
				</Button>
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<UserCog />
					<span>Manage Account</span>
				</Button>
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<FolderCog />
					<span>Automations</span>
				</Button>
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<img
						src="https://www.google.com/s2/favicons?sz=32&domain=google.com"
						alt="Google"
						width={16}
						height={16}
						className="size-4 shrink-0"
					/>
					<span>Install Google App</span>
				</Button>
			</div>

			<Divider />

			<div className="pt-1.5">
				<Button
					variant="ghost"
					color="neutral"
					size="sm"
					className="text-fg-secondary hover:text-fg w-full justify-start font-normal">
					<LogOut />
					<span>Logout</span>
				</Button>
			</div>
		</Card>
	)
}

export function ExportCompleteAlertCard() {
	return (
		<Alert
			color="success"
			variant="outline"
			className="bg-elevation-level1 border-soft items-center rounded-xl px-3.5 py-3">
			<AlertIcon className="text-success mt-0">
				<CheckCircle2 className="size-4" />
			</AlertIcon>
			<AlertContent className="gap-0.5">
				<AlertTitle className="text-fg mt-0 text-sm font-medium">
					Export complete
				</AlertTitle>
				<AlertDescription className="text-fg-tertiary text-xs">
					Your CSV file is ready.
				</AlertDescription>
			</AlertContent>
			<AlertToolbar>
				<Button variant="outline" color="neutral" size="xs">
					Cancel
				</Button>
			</AlertToolbar>
		</Alert>
	)
}

export function KaelinProfileCard() {
	const [following, setFollowing] = React.useState(false)

	return (
		<Card className="border-soft w-full gap-4 p-4 shadow-none">
			<div className="flex items-center gap-3">
				<Avatar size="2xl" rounded="circle">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/8.png"
						alt="Kaelin Tristian"
					/>
					<AvatarFallback>KT</AvatarFallback>
				</Avatar>
				<div className="min-w-0">
					<div className="flex items-center gap-1">
						<p className="text-fg truncate text-sm font-semibold">
							Kaelin Tristian
						</p>
						<BadgeCheck className="fill-info text-elevation-level1 size-4 shrink-0" />
					</div>
					<p className="text-fg-tertiary text-xs">@kaelintristi</p>
				</div>
			</div>

			<div className="grid grid-cols-3 text-center">
				<div>
					<p className="text-fg text-sm font-semibold tabular-nums">9,194</p>
					<p className="text-fg-tertiary text-xs">Posts</p>
				</div>
				<div>
					<p className="text-fg text-sm font-semibold tabular-nums">
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={following ? "413.1k" : "413k"}
								initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
								transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
								className="inline-block">
								{following ? "413.1k" : "413k"}
							</motion.span>
						</AnimatePresence>
					</p>
					<p className="text-fg-tertiary text-xs">Followers</p>
				</div>
				<div>
					<p className="text-fg text-sm font-semibold tabular-nums">15.4k</p>
					<p className="text-fg-tertiary text-xs">Following</p>
				</div>
			</div>

			<div className="grid grid-cols-3 gap-1.5">
				{KAELIN_IMAGES.map((image) => (
					<Image
						key={image.id}
						src={image.src}
						alt={image.alt}
						width={92}
						height={92}
						className="aspect-square w-full rounded-lg object-cover"
					/>
				))}
			</div>

			<div className="flex items-center gap-2">
				<motion.div whileTap={{ scale: 0.96 }} className="flex-1">
					<Button
						variant={following ? "soft" : "outline"}
						color={following ? "primary" : "neutral"}
						size="sm"
						onClick={() => setFollowing((prev) => !prev)}
						className="w-full overflow-hidden">
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={following ? "following" : "follow"}
								initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
								transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}>
								{following ? "Following" : "Follow"}
							</motion.span>
						</AnimatePresence>
					</Button>
				</motion.div>
				<motion.div whileTap={{ scale: 0.96 }} className="flex-1">
					<Button variant="strong" color="primary" size="sm" className="w-full">
						Message
					</Button>
				</motion.div>
			</div>
		</Card>
	)
}

export function VerificationCodeRow() {
	return (
		<OTPField
			defaultValue="428679"
			aria-label="Verification code"
			className="w-full justify-between gap-2">
			{Array.from({ length: 6 }).map((_, index) => (
				<OTPInput
					key={index}
					className="bg-elevation-level1 border-soft h-11 min-w-0 flex-1 rounded-xl text-sm font-medium"
				/>
			))}
			<OTPHiddenInput />
		</OTPField>
	)
}

export function AcmeCloudSidebarCard() {
	const layoutScope = React.useId()
	const [activeNav, setActiveNav] = React.useState("Home")
	const [folders, setFolders] = React.useState<FavouriteFolder[]>(() => [
		...INITIAL_FAVOURITE_FOLDERS,
	])
	const [openFolderId, setOpenFolderId] = React.useState<string | null>(
		"icon-guidelines"
	)
	const [activeFile, setActiveFile] = React.useState(
		"icon-guidelines/Arrow up and down"
	)
	const [isAddingFolder, setIsAddingFolder] = React.useState(false)
	const [newFolderName, setNewFolderName] = React.useState("")
	const folderCommittedRef = React.useRef(false)

	const openAddFolder = () => {
		folderCommittedRef.current = false
		setNewFolderName("")
		setIsAddingFolder(true)
	}

	const commitAddFolder = () => {
		if (folderCommittedRef.current) return
		folderCommittedRef.current = true
		const trimmed = newFolderName.trim()
		setNewFolderName("")
		setIsAddingFolder(false)
		if (!trimmed) return

		const id = `folder-${Date.now()}`
		setFolders((prev) => [...prev, { id, name: trimmed, files: [] }])
		setOpenFolderId(id)
	}

	const cancelAddFolder = () => {
		folderCommittedRef.current = true
		setNewFolderName("")
		setIsAddingFolder(false)
	}

	return (
		<Card className="border-soft h-full min-h-0 w-70 shrink-0 gap-0 overflow-hidden p-0 shadow-none">
			<SidebarProvider
				defaultWidth="100%"
				className="h-full min-h-0 w-full bg-transparent">
				<Sidebar
					collapsible="none"
					className="bg-elevation-level1 static h-full w-full">
					<SidebarHeader className="gap-3 p-3.5">
						<div className="flex items-center gap-2.5">
							<div className="bg-primary text-primary-fg flex size-8 shrink-0 items-center justify-center rounded-lg">
								<Sparkles className="size-4" />
							</div>
							<div className="min-w-0 flex-1">
								<p className="text-sidebar-fg truncate text-sm font-semibold">
									Acme Cloud
								</p>
								<p className="text-fg-tertiary truncate text-xs">
									design@radianos.com
								</p>
							</div>
							<ChevronDown className="text-fg-tertiary size-4 shrink-0" />
						</div>

						<Button
							variant="outline"
							color="neutral"
							size="sm"
							className="w-full justify-center">
							<Upload />
							<span>Upload File</span>
						</Button>
					</SidebarHeader>

					<SidebarContent className="gap-0">
						<SidebarGroup className="px-2.5 py-1.5">
							<SidebarGroupContent>
								<SidebarMenu>
									{CLOUD_NAV_ITEMS.map((item) => {
										const Icon = item.icon
										const active = activeNav === item.label
										return (
											<SidebarMenuItem key={item.label} className="relative">
												{active && (
													<motion.span
														layoutId={`${layoutScope}-nav-indicator`}
														transition={SPRING_SNAPPY}
														aria-hidden="true"
														className="bg-primary pointer-events-none absolute top-1.5 bottom-1.5 left-0 z-10 w-0.5 rounded-full"
													/>
												)}
												<SidebarMenuButton
													size="sm"
													isActive={active}
													onClick={() => setActiveNav(item.label)}
													className="[&>svg]:size-4">
													<Icon className="size-4" />
													<span>{item.label}</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										)
									})}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>

						<SidebarSeparator className="my-2" />

						<SidebarGroup className="px-2.5 py-1.5">
							<div className="flex items-center justify-between px-2 pb-1">
								<SidebarGroupLabel className="text-fg-tertiary h-auto p-0 text-xs font-medium">
									Favourites
								</SidebarGroupLabel>
								<CompactButton
									variant="ghost"
									color="neutral"
									size="sm"
									aria-label="Add favourite folder"
									onMouseDown={(e) => {
										if (isAddingFolder) e.preventDefault()
									}}
									onClick={() =>
										isAddingFolder ? commitAddFolder() : openAddFolder()
									}>
									<Plus />
								</CompactButton>
							</div>

							<SidebarGroupContent>
								<SidebarMenu>
									{folders.map((folder) => {
										const isOpen = openFolderId === folder.id
										return (
											<SidebarCollapsible
												key={folder.id}
												open={isOpen}
												onOpenChange={(open) =>
													setOpenFolderId(open ? folder.id : null)
												}>
												<SidebarMenuItem>
													<SidebarCollapsibleTrigger asChild>
														<SidebarMenuButton
															size="sm"
															className="[&>svg]:size-4">
															<FolderIcon className="size-4 shrink-0" />
															<span>{folder.name}</span>
															<ChevronDown className="text-fg-tertiary ml-auto size-3.5 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
														</SidebarMenuButton>
													</SidebarCollapsibleTrigger>
													<AnimatePresence initial={false}>
														{isOpen && (
															<SidebarCollapsibleContent
																forceMount
																asChild
																className="animate-none!">
																<motion.div
																	key="folder-content"
																	initial={{
																		opacity: 0,
																		height: 0,
																		filter: "blur(4px)",
																	}}
																	animate={{
																		opacity: 1,
																		height: "auto",
																		filter: "blur(0px)",
																	}}
																	exit={{
																		opacity: 0,
																		height: 0,
																		filter: "blur(4px)",
																	}}
																	transition={{
																		duration: 0.22,
																		ease: [0.22, 1, 0.36, 1],
																	}}
																	className="overflow-hidden">
																	<SidebarMenuSub className="mr-0 pr-0">
																		{folder.files.length > 0 ? (
																			folder.files.map((file) => {
																				const fileKey = `${folder.id}/${file.label}`
																				return (
																					<SidebarMenuSubItem key={fileKey}>
																						<SidebarMenuSubButton
																							asChild
																							size="sm"
																							isActive={activeFile === fileKey}
																							className="w-full cursor-pointer text-left">
																							<button
																								type="button"
																								onClick={() =>
																									setActiveFile(fileKey)
																								}>
																								{file.kind === "PDF" ? (
																									<PdfIcon className="size-4 shrink-0" />
																								) : (
																									<DocIcon className="size-4 shrink-0" />
																								)}
																								<span>{file.label}</span>
																							</button>
																						</SidebarMenuSubButton>
																					</SidebarMenuSubItem>
																				)
																			})
																		) : (
																			<SidebarMenuSubItem>
																				<span className="text-fg-tertiary block px-2 py-1.5 text-xs">
																					No files yet
																				</span>
																			</SidebarMenuSubItem>
																		)}
																	</SidebarMenuSub>
																</motion.div>
															</SidebarCollapsibleContent>
														)}
													</AnimatePresence>
												</SidebarMenuItem>
											</SidebarCollapsible>
										)
									})}

									{isAddingFolder && (
										<SidebarMenuItem>
											<form
												onSubmit={(e) => {
													e.preventDefault()
													commitAddFolder()
												}}
												className="flex items-center gap-2 px-2 py-0.5">
												<FolderIcon className="size-4 shrink-0" />
												<Input
													size="xs"
													autoFocus
													value={newFolderName}
													onChange={(e) => setNewFolderName(e.target.value)}
													onBlur={commitAddFolder}
													onKeyDown={(e) => {
														if (e.key === "Escape") {
															cancelAddFolder()
														}
													}}
													placeholder="Folder name..."
													aria-label="New favourite folder name"
													className="h-7 text-xs"
												/>
											</form>
										</SidebarMenuItem>
									)}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>

					<SidebarFooter className="mt-auto gap-0 p-0">
						<div className="space-y-3 px-3 pt-2 pb-3">
							<div className="border-border bg-fill2 space-y-3 rounded-xl border p-3.5">
								<div className="flex items-center justify-between">
									<span className="text-fg text-sm leading-5 font-medium">
										Storage
									</span>
									<span className="text-fg-secondary text-xs tabular-nums">
										8.9 GB / 15 GB
									</span>
								</div>
								<div className="bg-fill4 flex h-1.5 w-full overflow-hidden rounded-full">
									<span className="bg-primary h-full w-[30%] rounded-l-full" />
									<span className="bg-warning h-full w-[10%]" />
									<span className="bg-error h-full w-[30%] rounded-r-full" />
								</div>
								<div className="text-fg-secondary flex items-center justify-between text-xs">
									<span className="flex items-center gap-1.5">
										<span className="bg-primary size-2 shrink-0 rounded-full" />
										Videos
									</span>
									<span className="flex items-center gap-1.5">
										<span className="bg-warning size-2 shrink-0 rounded-full" />
										Documents
									</span>
									<span className="flex items-center gap-1.5">
										<span className="bg-error size-2 shrink-0 rounded-full" />
										Images
									</span>
								</div>
							</div>

							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton size="sm" className="[&>svg]:size-4">
										<LifeBuoy className="text-fg-secondary size-4" />
										<span>Support Center</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
								<SidebarMenuItem>
									<SidebarMenuButton size="sm" className="[&>svg]:size-4">
										<Settings className="text-fg-secondary size-4" />
										<span>Settings</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							</SidebarMenu>
						</div>

						<div className="border-soft flex items-center gap-3 border-t px-3.5 py-3.5">
							<Avatar size="md" rounded="square" className="bg-rose-focus">
								<AvatarImage
									src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/10.png"
									alt="Alex Simmons"
								/>
								<AvatarFallback>AS</AvatarFallback>
							</Avatar>
							<div className="min-w-0 flex-1">
								<p className="text-sidebar-fg truncate text-sm leading-5 font-medium">
									Alex Simmons
								</p>
								<p className="text-fg-secondary truncate text-xs leading-4">
									simmon@radianos.com
								</p>
							</div>
							<CompactButton
								variant="ghost"
								color="neutral"
								size="sm"
								aria-label="User options"
								className="text-fg-tertiary">
								<MoreHorizontal />
							</CompactButton>
						</div>
					</SidebarFooter>
				</Sidebar>
			</SidebarProvider>
		</Card>
	)
}
