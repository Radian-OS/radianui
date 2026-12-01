"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	AvatarIndicator,
} from "@/registry/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/registry/ui/card"
import { Input, InputWrapper } from "@/registry/ui/input"
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuDivider,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarSeparator,
	useSidebar,
} from "@/registry/ui/sidebar"

interface DashboardSidebarProps {
	activeNav: string
	onSelectNav: (nav: string) => void
}

function RadianLogo({
	width = 32,
	height = 32,
	...props
}: React.ComponentProps<"svg">) {
	const uid = React.useId()
	const clipId = `radian-clip-${uid}`
	const gradId = `radian-grad-${uid}`

	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 48 48"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}>
			<g clipPath={`url(#${clipId})`}>
				<path
					d="M35.2 0H12.8C5.73075 0 0 5.73075 0 12.8V35.2C0 42.2692 5.73075 48 12.8 48H35.2C42.2692 48 48 42.2692 48 35.2V12.8C48 5.73075 42.2692 0 35.2 0Z"
					fill={`url(#${gradId})`}
				/>
				<path
					d="M41.5168 16.9408C41.8032 17.0048 41.7296 17.6544 41.5744 17.9024C41.3024 18.3328 40.3776 18.9408 38.4048 19.928C29.7776 23.9328 21.8896 26.7072 11.0432 29.6032C9.64159 29.9776 8.59999 30.072 7.82399 30.072C7.04799 30.072 5.68639 29.808 6.69119 29.1328C7.69599 28.4576 8.15039 28.192 8.47039 28.0048C12.3664 25.8368 12.1808 24.2832 13.5296 20.3104C15.4896 13.8592 23.1792 10.888 29.1872 13.6656C31.3696 14.64 32.7504 16.3664 35.0944 16.9536C36.4176 17.288 38.3152 17.2592 39.704 17.1136C40.256 17.12 40.968 16.8176 41.5152 16.9408H41.5168ZM20.3728 23.6928C22.7728 22.8336 25.6032 21.8848 27.608 21.1136C28.2272 20.8736 28.8048 20.6944 29.4448 20.3936C29.7264 20.2592 29.992 20.0544 30.28 19.7632C31.176 18.8 28.6704 17.3968 27.9504 17.0112C23.1024 14.4704 17.3808 17.688 16.712 23.0336C16.5936 24.16 17.0208 24.632 18.128 24.3856C18.896 24.2208 19.6832 23.9312 20.3584 23.696L20.3712 23.6912L20.3728 23.6928Z"
					fill="white"
				/>
				<path
					d="M34.6224 25.9056C35.0624 26.824 34.6752 27.968 34.3904 28.896C33.8496 30.4512 32.9232 31.8192 31.7088 32.92C31.1072 33.488 30.464 33.9856 29.7264 34.3792C26.7168 36.0592 22.712 36.0176 19.7424 34.2736C18.5168 33.5456 16.8512 32.4848 17.7968 30.8576C18.1488 30.3328 18.6544 29.7392 19.2912 29.816C19.7344 29.8768 20.112 30.344 20.4672 30.6368C21.3872 31.4272 22.4176 31.896 23.6928 32.136C25.6176 32.4784 27.68 31.9088 29.176 30.664C30.3568 29.6688 31.1504 28.32 31.4176 26.7792C31.5136 26.2496 31.5712 25.4976 32.0176 25.2048C32.7552 24.7424 34.1984 25.112 34.616 25.8928L34.6208 25.9024L34.6224 25.9056Z"
					fill="white"
				/>
				<path
					d="M12.84 39.1856C12.84 39.248 12.8208 39.3088 12.784 39.36C12.7472 39.4112 12.6944 39.4496 12.6352 39.4704L12.1056 39.6448C11.9392 39.7008 11.7888 39.7936 11.664 39.9184C11.5408 40.0432 11.4464 40.1936 11.392 40.36L11.208 40.8864C11.1872 40.9456 11.1488 40.9968 11.0976 41.032C11.0592 41.0592 11.0144 41.0784 10.968 41.0848C10.9216 41.0912 10.8736 41.088 10.8288 41.0736C10.784 41.0592 10.744 41.0336 10.7104 41C10.6768 40.9664 10.6528 40.9248 10.6384 40.88L10.4608 40.3504C10.4032 40.184 10.3072 40.0336 10.1792 39.912C10.056 39.7856 9.90399 39.688 9.73599 39.6304L9.20639 39.4528C9.14719 39.4336 9.09439 39.3968 9.05759 39.3456C9.02079 39.2944 9.00159 39.232 9.00159 39.1696C9.00159 39.1072 9.02079 39.0448 9.05759 38.9936C9.09439 38.9408 9.14879 38.9024 9.20959 38.8832L9.73599 38.7056C9.90559 38.648 10.0592 38.552 10.184 38.424C10.3104 38.2992 10.408 38.1472 10.4656 37.9792L10.64 37.4576C10.656 37.3984 10.6928 37.3456 10.7408 37.3088C10.7904 37.2688 10.8512 37.248 10.9152 37.2464C10.9776 37.2464 11.04 37.2624 11.0928 37.2976C11.1456 37.3312 11.1872 37.3824 11.208 37.4416L11.3856 37.9792C11.4432 38.1472 11.5408 38.2992 11.6672 38.424C11.792 38.552 11.944 38.648 12.112 38.7056L12.6384 38.8912C12.6976 38.9104 12.7488 38.9472 12.7856 38.9984C12.8224 39.0528 12.84 39.1184 12.8368 39.184L12.84 39.1856Z"
					fill="currentColor"
					fillOpacity="0.2"
				/>
				<path
					d="M17.592 42.4928C17.592 42.5376 17.5776 42.5824 17.5504 42.6192C17.5232 42.656 17.4848 42.6848 17.4416 42.6992L17.0576 42.8256C16.9376 42.8656 16.8272 42.9344 16.7376 43.024C16.648 43.1136 16.5808 43.224 16.5408 43.344L16.408 43.7264C16.392 43.7696 16.3648 43.8064 16.328 43.832C16.3008 43.8512 16.2672 43.8656 16.2336 43.8704C16.2 43.8752 16.1648 43.872 16.1328 43.8624C16.1008 43.8512 16.0704 43.8336 16.0464 43.8096C16.0224 43.7856 16.0048 43.7552 15.9936 43.7232L15.8656 43.3392C15.824 43.2176 15.7536 43.1088 15.6608 43.0208C15.5712 42.928 15.4608 42.8592 15.3392 42.816L14.9552 42.688C14.912 42.6752 14.8736 42.6464 14.8464 42.6112C14.8192 42.5744 14.8064 42.5296 14.8064 42.4832C14.8064 42.4368 14.8208 42.3936 14.8464 42.3552C14.8736 42.3168 14.912 42.2896 14.9568 42.2752L15.3392 42.1472C15.4624 42.1056 15.5728 42.0368 15.664 41.9424C15.7568 41.8528 15.8256 41.7424 15.8688 41.6208L15.9952 41.2432C16.0064 41.2 16.0336 41.1616 16.0688 41.1344C16.1056 41.1056 16.1488 41.0896 16.1952 41.0896C16.2416 41.0896 16.2864 41.1008 16.3248 41.1264C16.3632 41.1504 16.3936 41.1872 16.408 41.2304L16.5376 41.6208C16.5792 41.7424 16.6496 41.8528 16.7424 41.9424C16.832 42.0352 16.9424 42.1056 17.0656 42.1472L17.448 42.2816C17.4912 42.2944 17.528 42.3216 17.5536 42.3584C17.5808 42.3984 17.5936 42.4448 17.5904 42.4928H17.592Z"
					fill="currentColor"
					fillOpacity="0.2"
				/>
				<path
					d="M38.376 5.62876C38.376 5.67676 38.36 5.72476 38.3328 5.76476C38.304 5.80476 38.264 5.83356 38.2176 5.84956L37.8064 5.98556C37.6768 6.02876 37.56 6.10076 37.464 6.19676C37.368 6.29276 37.296 6.40956 37.2528 6.53916L37.1104 6.94716C37.0944 6.99196 37.064 7.03196 37.0256 7.06076C36.9952 7.08156 36.9616 7.09596 36.9248 7.10236C36.888 7.10716 36.8512 7.10557 36.8176 7.09277C36.7824 7.08157 36.752 7.06237 36.7248 7.03517C36.6992 7.00956 36.68 6.97756 36.6688 6.94236L36.5312 6.53277C36.4864 6.40317 36.4112 6.28636 36.312 6.19196C36.216 6.09436 36.0992 6.01916 35.9696 5.97436L35.5584 5.83676C35.512 5.82236 35.472 5.79356 35.4432 5.75356C35.4144 5.71356 35.4 5.66556 35.4 5.61756C35.4 5.56956 35.416 5.52156 35.4432 5.48156C35.472 5.44156 35.5136 5.41116 35.5616 5.39676L35.9696 5.25916C36.1008 5.21436 36.2208 5.14076 36.3168 5.04156C36.4144 4.94556 36.4896 4.82716 36.5344 4.69756L36.6704 4.29436C36.6832 4.24796 36.7104 4.20796 36.7488 4.17916C36.7872 4.14876 36.8352 4.13116 36.8848 4.13116C36.9344 4.13116 36.9824 4.14396 37.0224 4.17116C37.064 4.19676 37.096 4.23676 37.112 4.28316L37.2496 4.69916C37.2944 4.82876 37.3696 4.94716 37.4688 5.04316C37.5648 5.14236 37.6832 5.21756 37.8144 5.26076L38.2224 5.40476C38.2688 5.41916 38.3088 5.44796 38.336 5.48796C38.3648 5.53116 38.3776 5.58076 38.376 5.63196V5.62876Z"
					fill="currentColor"
					fillOpacity="0.2"
				/>
				<path
					d="M41.3408 40.216C41.3328 40.2464 41.3152 40.2736 41.2912 40.2928C41.2672 40.312 41.2368 40.3248 41.2048 40.3264L40.9264 40.3424C40.8384 40.3472 40.7536 40.3728 40.6784 40.4176C40.6032 40.4608 40.5376 40.5216 40.4896 40.5952L40.3328 40.8256C40.3152 40.8512 40.2896 40.8704 40.2608 40.8816C40.2384 40.8896 40.2144 40.8928 40.192 40.8896C40.168 40.8864 40.1456 40.8784 40.1264 40.8656C40.1072 40.8528 40.0896 40.8352 40.0784 40.8144C40.0672 40.7936 40.0608 40.7712 40.0592 40.7472L40.0416 40.4688C40.0352 40.3808 40.008 40.296 39.9616 40.2208C39.9184 40.144 39.8576 40.0784 39.784 40.0272L39.5504 39.8736C39.5248 39.856 39.504 39.832 39.4928 39.8032C39.4816 39.7744 39.48 39.7408 39.488 39.7104C39.496 39.68 39.5136 39.6528 39.5376 39.632C39.5632 39.6112 39.5936 39.6 39.6256 39.5984L39.9024 39.5808C39.992 39.576 40.0784 39.5488 40.1552 39.5024C40.232 39.4592 40.2992 39.3984 40.3488 39.3248L40.5008 39.096C40.5168 39.0688 40.5408 39.048 40.5696 39.0368C40.5984 39.024 40.632 39.0208 40.6624 39.0304C40.6928 39.0384 40.72 39.0544 40.7408 39.0784C40.7616 39.1024 40.776 39.1312 40.7776 39.1632L40.7936 39.4464C40.8 39.5344 40.8272 39.6208 40.872 39.6976C40.9152 39.776 40.976 39.8416 41.0512 39.8912L41.2816 40.0496C41.3072 40.0656 41.328 40.0912 41.3392 40.12C41.3504 40.1504 41.3504 40.1856 41.3392 40.216H41.3408Z"
					fill="currentColor"
					fillOpacity="0.2"
				/>
				<path
					d="M8.55519 6.2144C8.57119 6.2416 8.57759 6.2736 8.57439 6.304C8.57119 6.336 8.55839 6.3648 8.53759 6.3888L8.35199 6.5968C8.29439 6.6624 8.25119 6.7408 8.22879 6.8256C8.20639 6.9104 8.20319 6.9984 8.22079 7.0848L8.27359 7.3584C8.27999 7.3888 8.27519 7.4208 8.26239 7.4496C8.25279 7.4704 8.23839 7.4896 8.21919 7.504C8.19999 7.5184 8.17919 7.5296 8.15519 7.5344C8.13279 7.5392 8.10879 7.5392 8.08479 7.5328C8.06239 7.5264 8.04159 7.5152 8.02399 7.4992L7.81439 7.3152C7.74719 7.2576 7.66879 7.216 7.58239 7.1952C7.49759 7.1712 7.40799 7.168 7.31999 7.184L7.04639 7.24C7.01599 7.2464 6.98399 7.2432 6.95519 7.2304C6.92639 7.2176 6.90239 7.1952 6.88639 7.168C6.87039 7.1408 6.86399 7.1088 6.86719 7.0784C6.87039 7.0464 6.88319 7.016 6.90559 6.9936L7.08959 6.7856C7.14879 6.7184 7.19039 6.6384 7.21279 6.552C7.23679 6.4656 7.23999 6.376 7.22399 6.2896L7.16959 6.0208C7.16159 5.9904 7.16479 5.96 7.17599 5.9312C7.18719 5.9024 7.20799 5.8768 7.23679 5.8608C7.26399 5.8448 7.29439 5.8368 7.32639 5.8384C7.35839 5.8384 7.38879 5.8512 7.41279 5.872L7.62399 6.0608C7.69119 6.1184 7.77119 6.16 7.85759 6.1824C7.94399 6.2064 8.03359 6.2096 8.11999 6.1936L8.39519 6.1424C8.42559 6.136 8.45759 6.1392 8.48479 6.152C8.51519 6.1664 8.53919 6.1904 8.55359 6.2192L8.55519 6.2144Z"
					fill="currentColor"
					fillOpacity="0.2"
				/>
			</g>
			<defs>
				<linearGradient
					id={gradId}
					x1="24"
					y1="0"
					x2="24"
					y2="48"
					gradientUnits="userSpaceOnUse">
					<stop stopColor="var(--color-primary)" />
					<stop offset="1" stopColor="var(--color-primary-border)" />
				</linearGradient>
				<clipPath id={clipId}>
					<rect width="48" height="48" fill="white" />
				</clipPath>
			</defs>
		</svg>
	)
}

interface NavItem {
	id: string
	label: string
	icon: React.ComponentProps<typeof IconSlot>["slot"]
}

interface NavGroup {
	label: string
	items: NavItem[]
}

const NAV_GROUPS: NavGroup[] = [
	{
		label: "Main Menu",
		items: [
			{ id: "Dashboard", label: "Dashboard", icon: "home" },
			{ id: "Products", label: "Products", icon: "store" },
			{ id: "Transactions", label: "Transactions", icon: "card" },
			{ id: "Reports", label: "Reports & Analytics", icon: "file-text" },
			{ id: "Messages", label: "Messages", icon: "messages-square" },
			{ id: "Team", label: "Team Performance", icon: "badge-check" },
			{ id: "Campaigns", label: "Campaigns", icon: "megaphone" },
		],
	},
	{
		label: "Customers",
		items: [
			{ id: "CustomerList", label: "Customer List", icon: "users" },
			{ id: "Channels", label: "Channels", icon: "tv" },
			{
				id: "OrderManagement",
				label: "Order Management",
				icon: "shopping-bag",
			},
		],
	},
	{
		label: "Management",
		items: [
			{ id: "Roles", label: "Roles & Permissions", icon: "user" },
			{ id: "Billing", label: "Billing & Subscription", icon: "receipt" },
			{ id: "Integrations", label: "Integrations", icon: "blocks" },
		],
	},
	{
		label: "Settings",
		items: [
			{ id: "Support", label: "Customer Support", icon: "headset" },
			{ id: "Help", label: "Help Center", icon: "help-circle" },
			{ id: "Settings", label: "System Settings", icon: "setting" },
		],
	},
]

type WorkspaceId = "debcon" | "xavion" | "qubio" | "personal"

const WORKSPACE_ITEMS: {
	id: WorkspaceId
	name: string
	members: string
	avatar: string
	fallback: string
	badge: string
	badgeVariant: "soft" | "outline"
	badgeColor: "info" | "warning" | "neutral"
}[] = [
	{
		id: "debcon",
		name: "Debcon Inc.",
		members: "14 members",
		avatar: "/media/debcon.png",
		fallback: "DC",
		badge: "Pro",
		badgeVariant: "soft",
		badgeColor: "info",
	},
	{
		id: "xavion",
		name: "Xavion Inc.",
		members: "51 members",
		avatar: "/media/xavion.png",
		fallback: "XV",
		badge: "Biz",
		badgeVariant: "soft",
		badgeColor: "warning",
	},
	{
		id: "qubio",
		name: "Qubio Inc.",
		members: "84 members",
		avatar: "/media/qubio.png",
		fallback: "QB",
		badge: "Free",
		badgeVariant: "outline",
		badgeColor: "neutral",
	},
	{
		id: "personal",
		name: "Personal",
		members: "Just You",
		avatar: "/media/personal.png",
		fallback: "AB",
		badge: "Free",
		badgeVariant: "outline",
		badgeColor: "neutral",
	},
]

export function UserAccountMenuContent({
	align = "end",
	side = "right",
	sideOffset = 8,
}: {
	align?: "start" | "center" | "end"
	side?: "top" | "right" | "bottom" | "left"
	sideOffset?: number
}) {
	return (
		<DropdownMenuContent
			align={align}
			side={side}
			sideOffset={sideOffset}
			className="[&_svg]:text-fg-secondary w-80 space-y-0.5">
			<div className="flex w-full items-center gap-2.5 p-2">
				<Avatar size="md" rounded="square" className="bg-fill2">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png"
						alt="Alex Rivera"
					/>
					<AvatarFallback className="text-xs">AR</AvatarFallback>
				</Avatar>
				<div className="flex-1">
					<p className="text-sm-p font-medium">Alex Rivera</p>
					<p className="text-fg-tertiary text-xs font-normal">
						alex@radian.com
					</p>
				</div>
				<Badge variant="strong" color="primary" size="md">
					PRO
				</Badge>
			</div>
			<DropdownMenuDivider />
			<div className="flex w-full items-center gap-2.5 p-2">
				<div className="flex-1">
					<p className="text-sm-p font-medium">Account Storage</p>
					<p className="text-fg-tertiary text-xs font-normal">
						Your account has 2GB storage
					</p>
				</div>
				<Badge variant="soft" color="primary">
					Manage
				</Badge>
			</div>
			<DropdownMenuDivider />
			<DropdownMenuItem className="px-2 py-1.5">
				<IconSlot slot="setting" className="size-5" />
				Settings
			</DropdownMenuItem>
			<DropdownMenuItem className="px-2 py-1.5">
				<IconSlot slot="user" className="size-5" />
				Manage Account
			</DropdownMenuItem>
			<DropdownMenuItem className="px-2 py-1.5">
				<IconSlot slot="bot" className="size-5" />
				Automations
			</DropdownMenuItem>
			<DropdownMenuItem className="px-2 py-1.5">
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					xmlns="http://www.w3.org/2000/svg">
					<path
						d="M18.55 19.55C18.0663 19.9611 17.5477 20.3291 17 20.65C14.7044 21.9769 11.9759 22.3377 9.41428 21.6533C6.85269 20.9688 4.6678 19.295 3.34 17C3.23018 16.8188 3.13004 16.6318 3.04 16.44L6.24 13.94C6.65125 15.1428 7.42682 16.1877 8.45903 16.9296C9.49124 17.6715 10.7288 18.0736 12 18.08C13.0547 18.0751 14.0895 17.7923 15 17.26C15.0991 17.2095 15.1929 17.1492 15.28 17.08L18.55 19.55Z"
						fill="#2BA24C"
					/>
					<path
						d="M5.91 12C5.9123 12.6572 6.02382 13.3094 6.24 13.93L3 16.43C2.33133 15.0495 1.98917 13.5338 2 12C1.99548 10.4277 2.36934 8.87739 3.09 7.47998L6.26 9.99998C6.02665 10.6409 5.90816 11.3179 5.91 12Z"
						fill="#F0B501"
					/>
					<path
						d="M18.59 5.40998L16.74 7.25998C16.619 7.36821 16.4623 7.42805 16.3 7.42805C16.1377 7.42805 15.981 7.36821 15.86 7.25998C15.1742 6.70071 14.3743 6.29841 13.5164 6.08136C12.6585 5.8643 11.7635 5.83776 10.8943 6.0036C10.0251 6.16944 9.20271 6.52364 8.48501 7.0413C7.76731 7.55895 7.17168 8.22751 6.74 8.99998C6.55409 9.32025 6.3936 9.65461 6.26 9.99998L3.09 7.47998C3.17 7.31998 3.25 7.15998 3.34 7.00998C4.07676 5.73504 5.086 4.63854 6.29562 3.79881C7.50524 2.95909 8.88537 2.39687 10.3374 2.15231C11.7895 1.90775 13.2777 1.98689 14.6956 2.38408C16.1135 2.78127 17.4263 3.4867 18.54 4.44998C18.6087 4.5082 18.6648 4.57986 18.7047 4.66055C18.7447 4.74124 18.7677 4.82925 18.7724 4.91918C18.7771 5.00911 18.7633 5.09904 18.732 5.18345C18.7006 5.26785 18.6523 5.34495 18.59 5.40998Z"
						fill="#E43E2B"
					/>
					<path
						d="M22 12.08C22.0083 13.502 21.7035 14.9084 21.1073 16.1993C20.511 17.4903 19.6379 18.6343 18.55 19.55L15.31 17.08C16.3885 16.3857 17.2184 15.3667 17.68 14.17H13.09C13.0043 14.1713 12.9191 14.1554 12.8397 14.1232C12.7602 14.0911 12.688 14.0432 12.6274 13.9826C12.5667 13.922 12.5189 13.8498 12.4867 13.7703C12.4545 13.6908 12.4386 13.6057 12.44 13.52V10.91C12.4386 10.8247 12.4545 10.74 12.4868 10.6611C12.5191 10.5821 12.5671 10.5106 12.6279 10.4507C12.6887 10.3909 12.761 10.344 12.8404 10.3129C12.9198 10.2819 13.0047 10.2673 13.09 10.27H21.24C21.393 10.2693 21.5414 10.3218 21.66 10.4185C21.7786 10.5151 21.8599 10.65 21.89 10.8C21.9653 11.2224 22.0021 11.6509 22 12.08Z"
						fill="#3B7DED"
					/>
				</svg>
				Install Google App
			</DropdownMenuItem>
			<DropdownMenuDivider />
			<DropdownMenuItem className="px-2 py-1.5">
				<IconSlot slot="logout" className="size-5" />
				Logout
			</DropdownMenuItem>
		</DropdownMenuContent>
	)
}

export function DashboardSidebar({
	activeNav,
	onSelectNav,
}: DashboardSidebarProps) {
	const [checkedWorkspaces, setCheckedWorkspaces] = React.useState<
		WorkspaceId[]
	>(["debcon"])

	const isWorkspaceChecked = (workspace: WorkspaceId) =>
		checkedWorkspaces.includes(workspace)

	const setWorkspaceChecked = (workspace: WorkspaceId, checked: boolean) => {
		setCheckedWorkspaces((current) =>
			checked
				? current.includes(workspace)
					? current
					: [...current, workspace]
				: current.filter((item) => item !== workspace)
		)
	}
	const { isMobile, setOpen, setOpenMobile } = useSidebar()

	return (
		<Sidebar
			collapsible="offcanvas"
			className="[&_[data-slot=sidebar-inner]]:bg-elevation-negative dark:[&_[data-slot=sidebar-inner]]:bg-elevation-level1 border-0 p-0 select-none">
			{/* Top Brand Header Card */}
			<SidebarHeader className="p-2">
				<DropdownMenu indicatorPosition="right">
					<DropdownMenuTrigger asChild>
						<Card className="border-border/70 bg-elevation-level1 dark:bg-elevation-level2 flex cursor-pointer flex-row items-center justify-between gap-0 rounded-xl p-2.5 shadow-none">
							<div className="flex min-w-0 items-center gap-2.5">
								<div className="flex size-9 shrink-0 items-center justify-center">
									<RadianLogo
										width={36}
										height={36}
										className="block shrink-0"
									/>
								</div>
								<div className="flex flex-col gap-1 truncate text-left">
									<span className="text-fg-tertiary text-xs leading-tight font-medium">
										Agency
									</span>
									<span className="text-fg truncate text-sm leading-tight font-semibold">
										Radian UI
									</span>
								</div>
							</div>
							<span
								className="text-fg-secondary flex size-6 shrink-0 items-center justify-center rounded-sm"
								aria-hidden="true">
								<IconSlot slot="chevrons-up-down" className="size-3.5" />
							</span>
						</Card>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="start" sideOffset={4} className="w-80">
						<DropdownMenuLabel className="uppercase">
							Switch Workspace
						</DropdownMenuLabel>
						{WORKSPACE_ITEMS.map((workspace) => (
							<DropdownMenuCheckboxItem
								key={workspace.id}
								checked={isWorkspaceChecked(workspace.id)}
								onCheckedChange={(checked) =>
									setWorkspaceChecked(workspace.id, checked === true)
								}
								onSelect={(event) => event.preventDefault()}>
								<Avatar size="sm" rounded="square">
									<AvatarImage src={workspace.avatar} alt={workspace.id} />
									<AvatarFallback>{workspace.fallback}</AvatarFallback>
								</Avatar>
								<div className="flex flex-1 flex-col gap-0.5">
									<span className="text-sm font-medium">{workspace.name}</span>
									<span className="text-fg-secondary text-xs">
										{workspace.members}
									</span>
								</div>
								<Badge
									variant={workspace.badgeVariant}
									color={workspace.badgeColor}>
									{workspace.badge}
								</Badge>
							</DropdownMenuCheckboxItem>
						))}
						<DropdownMenuDivider />
						<DropdownMenuItem>
							<IconSlot slot="plus" />
							Create Workspace
						</DropdownMenuItem>
						<DropdownMenuItem>
							<IconSlot slot="link" />
							Join with invite link
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>

				{/* Mobile search moved out of cramped top header into sidebar menu */}
				<InputWrapper className="mt-2.5 w-full sm:hidden">
					<IconSlot slot="search" className="text-fg-tertiary size-4" />
					<Input type="search" placeholder="Search..." />
				</InputWrapper>
			</SidebarHeader>

			{/* Sidebar Navigation */}
			<SidebarContent className="[scrollbar-width:none] overflow-y-auto [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
				{NAV_GROUPS.map((group, idx) => (
					<React.Fragment key={group.label}>
						{idx > 0 && <SidebarSeparator className="mx-0" />}
						<SidebarGroup className="p-2">
							<SidebarGroupLabel className="text-fg-tertiary px-2 py-1 text-xs font-semibold">
								{group.label}
							</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu className="gap-0.5">
									{group.items.map((item) => {
										const isActive = activeNav === item.id

										return (
											<SidebarMenuItem key={item.id}>
												<SidebarMenuButton
													size="sm"
													isActive={isActive}
													onClick={() => {
														onSelectNav(item.id)
														if (isMobile) setOpenMobile(false)
														else if (window.innerWidth < 1024) setOpen(false)
													}}
													className={cn(
														"h-8 px-2 text-sm font-medium transition-colors",
														isActive
															? "text-fg font-medium"
															: "text-fg-secondary"
													)}>
													<IconSlot slot={item.icon} className="size-4" />
													<span>{item.label}</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										)
									})}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</React.Fragment>
				))}
			</SidebarContent>

			{/* Sidebar Footer User Profile */}
			<SidebarFooter className="p-2">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Card className="border-border/70 bg-elevation-level1 dark:bg-elevation-level2 flex cursor-pointer flex-row items-center justify-between gap-0 rounded-xl p-2.5 shadow-none">
							<div className="flex min-w-0 items-center gap-2.5">
								<Avatar
									size="md"
									rounded="square"
									className="border-border/60 bg-fill2 shrink-0 border">
									<AvatarImage
										src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png"
										alt="Alex Rivera"
									/>
									<AvatarFallback className="text-xs font-semibold">
										AR
									</AvatarFallback>
									<AvatarIndicator className="bg-success ring-bg -right-0.5 -bottom-0.5 size-2 rounded-full ring-2" />
								</Avatar>
								<div className="flex flex-col gap-1 truncate text-left">
									<span className="text-fg truncate text-sm leading-tight font-semibold">
										Alex Rivera
									</span>
									<span className="text-fg-secondary truncate text-xs leading-tight">
										Pro Plan
									</span>
								</div>
							</div>
							<span
								className="text-fg-secondary flex size-6 shrink-0 items-center justify-center rounded-sm"
								aria-hidden="true">
								<IconSlot slot="down" className="size-3.5" />
							</span>
						</Card>
					</DropdownMenuTrigger>
					<UserAccountMenuContent
						align={isMobile ? "center" : "end"}
						side={isMobile ? "top" : "right"}
						sideOffset={8}
					/>
				</DropdownMenu>
			</SidebarFooter>
		</Sidebar>
	)
}
