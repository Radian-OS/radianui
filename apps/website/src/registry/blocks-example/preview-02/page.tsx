"use client"

import { useState } from "react"
import {
	Bold,
	CreditCard,
	Info,
	Italic,
	LayoutDashboard,
	Megaphone,
	Pin,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion"
import {
	Alert,
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
} from "@/components/ui/alert"
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge, BadgeDot } from "@/components/ui/badge"
import {
	Banner,
	BannerContent,
	BannerDescription,
	BannerIcon,
	BannerTitle,
} from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
	Command,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command"
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { CurrencyInput } from "@/components/ui/currency-input"
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { Divider } from "@/registry/ui/divider"
import {
	Drawer,
	DrawerBody,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer"
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuDivider,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/registry/ui/field"
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Input, InputWrapper } from "@/components/ui/input"
import {
	Menubar,
	MenubarContent,
	MenubarItem,
	MenubarMenu,
	MenubarSeparator,
	MenubarTrigger,
} from "@/components/ui/menubar"
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { OTPField, OTPInput } from "@/components/ui/otp-field"
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/registry/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
	ResizableGroup,
	ResizablePanel,
	ResizableSeparator,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/registry/ui/scroll-area"
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
} from "@/components/ui/sidebar"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { Slider, SliderThumb } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TextArea } from "@/components/ui/text-area"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip"

// ──────────────────────────────────────────────
// Contribution History (no chart — just summary)
// ──────────────────────────────────────────────
function ContributionHistoryCard() {
	const months = [
		{ label: "Dec", value: 60 },
		{ label: "Jan", value: 80 },
		{ label: "Feb", value: 55 },
		{ label: "Mar", value: 90 },
		{ label: "Apr", value: 45 },
		{ label: "May", value: 100 },
	]

	return (
		<Card className="flex flex-col gap-4">
			<CardHeader className="pb-0">
				<CardTitle className="text-base font-semibold">
					Contribution History
				</CardTitle>
				<CardDescription>Last 6 months of activity</CardDescription>
			</CardHeader>

			<CardContent className="flex h-28 items-end gap-2">
				{months.map((m) => (
					<div
						key={m.label}
						className="flex flex-1 flex-col items-center gap-1">
						<div
							className="bg-foreground/80 w-full rounded-sm"
							style={{ height: `${m.value}%` }}
						/>
						<span className="text-fg-tertiary text-[10px]">{m.label}</span>
					</div>
				))}
			</CardContent>

			<Divider />

			<CardContent className="grid grid-cols-2 gap-4 pt-0">
				<div>
					<p className="text-fg-tertiary mb-0.5 text-[10px] tracking-widest uppercase">
						Upcoming
					</p>
					<p className="text-sm font-bold">May 25, 2024</p>
					<p className="text-fg-tertiary text-xs">$1,000 scheduled</p>
				</div>
				<div>
					<p className="text-fg-tertiary mb-0.5 text-[10px] tracking-widest uppercase">
						Auto-Save Plan
					</p>
					<p className="text-sm font-bold">Accelerated</p>
					<p className="text-fg-tertiary text-xs">Recurring weekly</p>
				</div>
			</CardContent>

			<CardFooter>
				<Button className="w-full" variant="glossy" size="lg">
					View Full Report
				</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Payout Threshold
// ──────────────────────────────────────────────
function PayoutThresholdCard() {
	const [amount, setAmount] = useState([2500])

	return (
		<Card className="relative">
			<button className="text-fg-tertiary hover:text-fg absolute top-4 right-4 transition-colors">
				<IconSlot slot="cross" className="h-4 w-4" />
			</button>

			<CardHeader className="pr-10">
				<CardTitle className="text-base font-semibold">
					Payout Threshold
				</CardTitle>
				<CardDescription>
					Set the minimum balance required before a payout is triggered.
				</CardDescription>
			</CardHeader>

			<CardContent className="space-y-5">
				<FieldGroup className="gap-5">
					<Field>
						<FieldLabel htmlFor="currency">Preferred Currency</FieldLabel>
						<Select>
							<SelectTrigger id="currency">
								<SelectValue placeholder="Select currency" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="usd">USD — United States Dollar</SelectItem>
								<SelectItem value="eur">EUR — Euro</SelectItem>
								<SelectItem value="gbp">GBP — British Pound</SelectItem>
							</SelectContent>
						</Select>
					</Field>

					<Field className="gap-3">
						<div className="flex items-center justify-between">
							<FieldLabel htmlFor="payout-amount">
								Minimum Payout Amount
							</FieldLabel>
							<span className="text-2xl font-bold tracking-tight">
								${amount[0].toLocaleString()}.00
							</span>
						</div>
						<Slider
							id="payout-amount"
							min={50}
							max={10000}
							step={50}
							value={amount}
							onValueChange={setAmount}>
							<SliderThumb />
						</Slider>
						<div className="text-fg-tertiary flex justify-between text-xs">
							<span>$50 (MIN)</span>
							<span>$10,000 (MAX)</span>
						</div>
					</Field>

					<Field>
						<FieldLabel htmlFor="notes">Notes</FieldLabel>
						<TextArea
							id="notes"
							placeholder="Add any notes for this payout configuration..."
							rows={3}
						/>
					</Field>
				</FieldGroup>
			</CardContent>

			<CardFooter>
				<Button className="w-full">Save Threshold</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Savings Targets
// ──────────────────────────────────────────────
function SavingsTargetsCard() {
	const targets = [
		{
			label: "Retirement",
			goal: 420000,
			achieved: 273000,
			pct: 65,
		},
		{
			label: "Real Estate",
			goal: 85000,
			achieved: 27200,
			pct: 32,
		},
	]

	return (
		<Card>
			<CardHeader className="flex flex-row items-start justify-between">
				<div>
					<CardTitle className="text-base font-semibold">
						Savings Targets
					</CardTitle>
					<CardDescription>Active milestones for 2024</CardDescription>
				</div>
				<Button size="lg" variant="outline">
					New Goal
				</Button>
			</CardHeader>

			<CardContent className="space-y-6">
				{targets.map((t) => (
					<div key={t.label} className="space-y-2">
						<p className="text-fg-tertiary text-[10px] font-medium tracking-widest uppercase">
							{t.label}
						</p>
						<p className="text-3xl font-bold tracking-tight">
							${t.goal.toLocaleString()}
						</p>
						<Progress value={t.pct} className="h-1.5" />
						<div className="text-fg-tertiary flex justify-between text-xs">
							<span>{t.pct}% achieved</span>
							<span>${t.achieved.toLocaleString()}</span>
						</div>
					</div>
				))}

				<p className="text-fg-tertiary border-t pt-4 text-xs">
					You have not met your targets for this year.
				</p>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Buy Investment
// ──────────────────────────────────────────────
function BuyInvestmentCard() {
	const [amount, setAmount] = useState("1,000.00")

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Buy Investment
				</CardTitle>
			</CardHeader>

			<CardContent className="space-y-4">
				<FieldGroup>
					<Field>
						<FieldLabel htmlFor="invest-amount">Amount to Invest</FieldLabel>
						<InputWrapper>
							<span className="text-fg-tertiary text-sm">$</span>
							<Input
								id="invest-amount"
								value={amount}
								onChange={(e) => setAmount(e.target.value)}
							/>
						</InputWrapper>
					</Field>

					<Field>
						<FieldLabel>Order Type</FieldLabel>
						<Card className="px-2 py-2">
							<CardContent className="space-y-2 px-1">
								<p className="text-sm font-medium">Market Order</p>
								<p className="text-fg-tertiary mt-0.5 text-xs">
									Market orders execute at the current price.
								</p>
							</CardContent>
						</Card>
					</Field>
				</FieldGroup>

				<div className="grid grid-cols-2 gap-3 text-sm">
					<div>
						<p className="text-fg-tertiary mb-0.5 text-xs">Estimated Shares</p>
						<p className="font-semibold">—</p>
					</div>
					<div>
						<p className="text-fg-tertiary mb-0.5 text-xs">Buying Power</p>
						<p className="font-semibold">—</p>
					</div>
				</div>
			</CardContent>

			<CardFooter className="flex-col gap-2">
				<Button className="w-full">Review Order</Button>
				<p className="text-fg-tertiary text-center text-[10px]">
					Trades are typically executed within market hours.
				</p>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Distribute Track
// ──────────────────────────────────────────────
function DistributeTrackCard() {
	return (
		<Card className="flex flex-col items-center text-center">
			<CardContent className="flex flex-col items-center gap-3 pt-8 pb-4">
				<div className="border-border flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed">
					<IconSlot slot="plus" className="text-fg-tertiary h-5 w-5" />
				</div>
				<div>
					<p className="text-sm font-semibold">Distribute Track</p>
					<p className="text-fg-tertiary mt-1 text-xs">
						Upload your first master to start reaching listeners on Spotify,
						Apple Music, and more.
					</p>
				</div>
			</CardContent>
			<CardFooter>
				<Button size="lg">Create Release</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Claimable Balance
// ──────────────────────────────────────────────
function ClaimableBalanceCard() {
	return (
		<Card>
			<CardHeader className="pb-2">
				<CardDescription>Claimable Balance</CardDescription>
				<div className="mt-1 flex items-center gap-3">
					<p className="text-4xl font-bold tracking-tight">$0.00</p>
					<Badge variant="outline">
						<BadgeDot />
						Pending Setup
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-2">
				<Divider />
				{[
					{ label: "Net Royalties", value: "$0.00", positive: false },
					{ label: "Processing Fee", value: "-$0.00", positive: false },
				].map((row) => (
					<div key={row.label} className="flex justify-between text-sm">
						<span className="text-fg-tertiary">{row.label}</span>
						<span>{row.value}</span>
					</div>
				))}
				<Divider />
				<div className="flex justify-between text-sm font-semibold">
					<span>Total Ready to Claim</span>
					<span>$0.00 USD</span>
				</div>
				<p className="text-fg-tertiary pt-2 text-xs">
					Once your bank is connected, balances over $10.00 are automatically
					eligible for monthly payouts.
				</p>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Recent Transactions
// ──────────────────────────────────────────────
const transactions = [
	{
		icon: "coffee",
		name: "Blue Bottle Coffee",
		category: "Food & Drink",
		date: "Today, 10:24 AM",
		amount: "-$6.50",
		positive: false,
	},
	{
		icon: "cart",
		name: "Whole Foods Market",
		category: "Groceries",
		date: "Yesterday",
		amount: "-$142.30",
		positive: false,
	},
	{
		icon: "card",
		name: "Stripe Payout",
		category: "Income",
		date: "Oct 12",
		amount: "+$4,200.00",
		positive: true,
	},
	{
		icon: "car",
		name: "Uber Technologies",
		category: "Transport",
		date: "Oct 11",
		amount: "-$24.00",
		positive: false,
	},
	{
		icon: "coffee",
		name: "Netflix Subscription",
		category: "Entertainment",
		date: "Oct 10",
		amount: "-$15.49",
		positive: false,
	},
]

function RecentTransactionsCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Recent Transactions
				</CardTitle>
				<CardDescription>Your latest account activity.</CardDescription>
			</CardHeader>

			<CardContent className="p-0">
				<ScrollArea className="h-72">
					<div className="divide-y">
						{transactions.map((tx) => (
							<div key={tx.name} className="flex items-center gap-3 px-6 py-3">
								<div className="bg-fill1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
									<IconSlot
										slot={tx.icon as any}
										className="text-fg-tertiary h-4 w-4"
									/>
								</div>
								<div className="min-w-0 flex-1">
									<p className="truncate text-sm font-medium">{tx.name}</p>
									<p className="text-fg-tertiary text-xs">{tx.category}</p>
								</div>
								<div className="shrink-0 text-right">
									<p
										className={`text-sm font-semibold ${tx.positive ? "text-success" : ""}`}>
										{tx.amount}
									</p>
									<p className="text-fg-tertiary text-[10px]">{tx.date}</p>
								</div>
							</div>
						))}
					</div>
				</ScrollArea>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Risk Allocation
// ──────────────────────────────────────────────
function RiskAllocationCard() {
	const [risk, setRisk] = useState([40])

	const level: {
		label: string
		badgeColor: "info" | "success" | "warning" | "error"
	} =
		risk[0] <= 25
			? {
					label: "Conservative",
					badgeColor: "info",
				}
			: risk[0] <= 50
				? {
						label: "Moderate",
						badgeColor: "success",
					}
				: risk[0] <= 75
					? {
							label: "Aggressive",
							badgeColor: "warning",
						}
					: {
							label: "Very Aggressive",
							badgeColor: "error",
						}

	const stocks = risk[0]
	const bonds = Math.round((100 - risk[0]) * 0.6)
	const cash = 100 - stocks - bonds

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Risk Allocation
				</CardTitle>
				<CardDescription>Adjust your portfolio risk tolerance.</CardDescription>
			</CardHeader>

			<CardContent className="space-y-5">
				<div className="flex items-center justify-between">
					<span className="text-fg-tertiary text-sm">Risk Level</span>
					<Badge variant="outline" color={level.badgeColor}>
						{level.label}
					</Badge>
				</div>

				<div className="space-y-3">
					<Slider
						min={0}
						max={100}
						step={1}
						value={risk}
						onValueChange={setRisk}>
						<SliderThumb />
					</Slider>
					<div className="text-fg-tertiary flex justify-between text-xs">
						<span>Low Risk</span>
						<span className="text-fg font-semibold">{risk[0]}%</span>
						<span>High Risk</span>
					</div>
				</div>

				<Divider />

				<div className="space-y-2.5">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Suggested Allocation
					</p>
					{[
						{ label: "Stocks / Equities", value: stocks, barColor: "bg-fg" },
						{
							label: "Bonds / Fixed Income",
							value: bonds,
							barColor: "bg-fg/40",
						},
						{ label: "Cash / Equivalents", value: cash, barColor: "bg-fg/15" },
					].map((item) => (
						<div key={item.label} className="space-y-1">
							<div className="flex justify-between text-xs">
								<span className="text-fg-tertiary">{item.label}</span>
								<span className="font-semibold">{item.value}%</span>
							</div>
							<div className="bg-fill1 h-1.5 w-full overflow-hidden rounded-full">
								<div
									className={`h-full rounded-full ${item.barColor} transition-all duration-300`}
									style={{ width: `${item.value}%` }}
								/>
							</div>
						</div>
					))}
				</div>
			</CardContent>

			<CardFooter>
				<Button className="w-full" variant="glossy" size="lg">
					Apply Allocation
				</Button>
			</CardFooter>
		</Card>
	)
}

type AlertKey = "payouts" | "savings" | "investments" | "security" | "marketing"
type AlertState = Record<AlertKey, boolean>
type Frequency = "instant" | "daily" | "weekly"
type NotificationItem = { key: AlertKey; label: string; desc: string }
type FrequencyOption = { value: Frequency; label: string; desc: string }

// ──────────────────────────────────────────────
// Notification Preferences
// ──────────────────────────────────────────────
function NotificationPreferencesCard() {
	const [alerts, setAlerts] = useState<AlertState>({
		payouts: true,
		savings: true,
		investments: false,
		security: true,
		marketing: false,
	})

	const [frequency, setFrequency] = useState<Frequency>("daily")

	const toggleAlert = (key: keyof typeof alerts) =>
		setAlerts((prev) => ({ ...prev, [key]: !prev[key] }))

	const notificationItems: NotificationItem[] = [
		{
			key: "payouts",
			label: "Payout Confirmations",
			desc: "When a payout is processed to your bank",
		},
		{
			key: "savings",
			label: "Savings Milestones",
			desc: "When you hit a savings target",
		},
		{
			key: "investments",
			label: "Investment Activity",
			desc: "Order fills, price alerts, dividends",
		},
		{
			key: "security",
			label: "Security Alerts",
			desc: "Login attempts and account changes",
		},
		{
			key: "marketing",
			label: "Tips & Promotions",
			desc: "Product updates and offers",
		},
	]

	const frequencies: FrequencyOption[] = [
		{ value: "instant", label: "Instant", desc: "As events happen" },
		{ value: "daily", label: "Daily", desc: "One digest per day" },
		{ value: "weekly", label: "Weekly", desc: "One digest per week" },
	]

	return (
		<Card className="col-span-1 sm:col-span-2">
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Notification Preferences
				</CardTitle>
				<CardDescription>
					Choose what you hear about and how often.
				</CardDescription>
			</CardHeader>

			<CardContent className="space-y-6">
				{/* Checkboxes */}
				<div className="space-y-1.5">
					<p className="text-fg-tertiary mb-3 text-xs font-medium tracking-widest uppercase">
						Alert Types
					</p>
					<Card className="gap-0 overflow-hidden py-1">
						<FieldGroup className="gap-0 divide-y">
							{notificationItems.map((item) => (
								<Field
									key={item.key}
									orientation="horizontal"
									className="hover:bg-fill1/40 items-start gap-3 px-4 py-3 transition-colors">
									<Checkbox
										id={`chk-${item.key}`}
										checked={alerts[item.key]}
										onCheckedChange={() => toggleAlert(item.key)}
										className="mt-0.5 shrink-0"
									/>
									<FieldLabel
										htmlFor={`chk-${item.key}`}
										className="min-w-0 cursor-pointer flex-col items-start gap-0.5">
										<span className="leading-tight">{item.label}</span>
										<span className="text-fg-tertiary text-xs font-normal">
											{item.desc}
										</span>
									</FieldLabel>
									{alerts[item.key] && (
										<Badge
											variant="soft"
											className="ml-auto shrink-0 text-[10px]">
											On
										</Badge>
									)}
								</Field>
							))}
						</FieldGroup>
					</Card>
				</div>

				<Divider />

				{/* Radio Group */}
				<div className="space-y-3">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Delivery Frequency
					</p>
					<RadioGroup
						value={frequency}
						onValueChange={(value) => setFrequency(value as Frequency)}
						className="grid grid-cols-3 gap-3">
						{frequencies.map((f) => (
							<Card
								key={f.value}
								className={cn(
									"p-0",
									frequency === f.value
										? "border-primary bg-primary/5"
										: "border-border hover:bg-fill1/40"
								)}>
								<Field
									orientation="horizontal"
									className="items-start gap-2.5 px-4 py-3">
									<RadioGroupItem
										id={`freq-${f.value}`}
										value={f.value}
										className="mt-0.5 shrink-0"
									/>
									<FieldLabel
										htmlFor={`freq-${f.value}`}
										className="cursor-pointer flex-col items-start gap-0.5">
										<span>{f.label}</span>
										<span className="text-fg-tertiary text-xs font-normal">
											{f.desc}
										</span>
									</FieldLabel>
								</Field>
							</Card>
						))}
					</RadioGroup>
				</div>
			</CardContent>

			<CardFooter className="justify-end gap-2">
				<Button variant="smooth" size="lg">
					Reset to Defaults
				</Button>
				<Button variant="smooth" size="lg">
					Save Preferences
				</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Privacy & Security Settings
// ──────────────────────────────────────────────
type SwitchSetting = {
	key: string
	label: string
	desc: string
	category: string
}
type SettingsState = Record<string, boolean>

function PrivacySettingsCard() {
	const settings: SwitchSetting[] = [
		{
			key: "2fa",
			category: "Security",
			label: "Two-Factor Authentication",
			desc: "Require a code in addition to your password",
		},
		{
			key: "biometric",
			category: "Security",
			label: "Biometric Login",
			desc: "Use Face ID or fingerprint to sign in",
		},
		{
			key: "sessionAlert",
			category: "Security",
			label: "New Session Alerts",
			desc: "Notify me when a new device logs in",
		},
		{
			key: "publicProfile",
			category: "Privacy",
			label: "Public Profile",
			desc: "Let others find your account by name",
		},
		{
			key: "analytics",
			category: "Privacy",
			label: "Usage Analytics",
			desc: "Share anonymised usage data to improve the app",
		},
		{
			key: "adPersonal",
			category: "Privacy",
			label: "Personalised Ads",
			desc: "Allow ads tailored to your activity",
		},
	]

	const [values, setValues] = useState<SettingsState>({
		"2fa": true,
		biometric: false,
		sessionAlert: true,
		publicProfile: false,
		analytics: true,
		adPersonal: false,
	})

	const toggle = (key: string) =>
		setValues((prev) => ({ ...prev, [key]: !prev[key] }))

	const grouped = settings.reduce<Record<string, SwitchSetting[]>>((acc, s) => {
		;(acc[s.category] ??= []).push(s)
		return acc
	}, {})

	const activeCount = Object.values(values).filter(Boolean).length

	return (
		<Card>
			<CardHeader className="flex flex-row items-start justify-between gap-4">
				<div>
					<CardTitle className="text-base font-semibold">
						Privacy & Security
					</CardTitle>
					<CardDescription>
						Manage access controls and data sharing.
					</CardDescription>
				</div>
				<Badge variant="outline" className="mt-0.5 shrink-0">
					{activeCount} / {settings.length} on
				</Badge>
			</CardHeader>

			<CardContent className="space-y-6">
				{Object.entries(grouped).map(([category, items]) => (
					<div key={category} className="space-y-1">
						<p className="text-fg-tertiary mb-3 text-[10px] font-medium tracking-widest uppercase">
							{category}
						</p>
						<FieldGroup className="gap-0 divide-y overflow-hidden rounded-md border">
							{items.map((item) => (
								<Field
									key={item.key}
									orientation="horizontal"
									className="hover:bg-fill1/40 justify-between gap-4 px-4 py-3 transition-colors">
									<FieldLabel
										htmlFor={`sw-${item.key}`}
										className="min-w-0 cursor-pointer flex-col items-start gap-0.5">
										<span className="leading-tight">{item.label}</span>
										<span className="text-fg-tertiary text-xs font-normal">
											{item.desc}
										</span>
									</FieldLabel>
									<Switch
										id={`sw-${item.key}`}
										checked={values[item.key]}
										onCheckedChange={() => toggle(item.key)}
										className="shrink-0"
									/>
								</Field>
							))}
						</FieldGroup>
					</div>
				))}
			</CardContent>

			<CardFooter className="justify-end gap-2">
				<Button
					variant="outline"
					size="lg"
					onClick={() =>
						setValues(Object.fromEntries(settings.map((s) => [s.key, false])))
					}>
					Disable All
				</Button>
				<Button size="lg">Save Settings</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Schedule Card
// ──────────────────────────────────────────────
function ScheduleCard() {
	const [date] = useState<Date | undefined>(new Date())

	const events: Record<string, { name: string; color: string }[]> = {
		[new Date().toDateString()]: [
			{ name: "Payout Scheduled", color: "bg-primary" },
		],
		[new Date(new Date().setDate(new Date().getDate() + 3)).toDateString()]: [
			{ name: "Savings Review", color: "bg-emerald-500" },
		],
		[new Date(new Date().setDate(new Date().getDate() + 7)).toDateString()]: [
			{ name: "Portfolio Rebalance", color: "bg-amber-500" },
		],
	}

	const selectedEvents = date ? (events[date.toDateString()] ?? []) : []

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">Schedule</CardTitle>
				<CardDescription>Upcoming financial events</CardDescription>
			</CardHeader>

			<CardContent className="flex flex-col items-center gap-4 p-0 pb-4">
				<Calendar
					mode="range"
					modifiers={{
						hasEvent: Object.keys(events).map((d) => new Date(d)),
					}}
				/>

				<div className="w-full space-y-1 px-6">
					<p className="text-fg-tertiary mb-2 text-[10px] font-medium tracking-widest uppercase">
						{date
							? date.toLocaleDateString("default", {
									weekday: "long",
									month: "long",
									day: "numeric",
								})
							: "Select a date"}
					</p>
					{selectedEvents.length > 0 ? (
						selectedEvents.map((ev) => (
							<div key={ev.name} className="flex items-center gap-2.5 py-1.5">
								<span className={`h-2 w-2 shrink-0 rounded-full ${ev.color}`} />
								<p className="text-sm font-medium">{ev.name}</p>
							</div>
						))
					) : (
						<p className="text-fg-tertiary text-sm">No events scheduled.</p>
					)}
				</div>
			</CardContent>

			<CardFooter>
				<Button className="w-full" size="lg" variant="outline">
					Add Event
				</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Team & Sync Status (Avatar + Spinner)
// ──────────────────────────────────────────────
function TeamSyncCard() {
	const members = [
		{
			name: "Maya Lin",
			role: "Treasury Lead",
			initials: "ML",
			src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png",
		},
		{
			name: "Devon Brooks",
			role: "Finance Ops",
			initials: "DB",
			src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png",
		},
		{
			name: "Elena Rostova",
			role: "Risk Analyst",
			initials: "ER",
			src: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/8.png",
		},
	]

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Account Approvers
				</CardTitle>
				<CardDescription>
					Team members with payout approval access
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="space-y-3">
					{members.map((member) => (
						<HoverCard key={member.name} openDelay={150}>
							<HoverCardTrigger asChild>
								<div className="hover:bg-fill1/40 -m-1 flex cursor-pointer items-center gap-3 rounded-lg p-1 transition-colors">
									<Avatar className="bg-info border-soft border">
										<AvatarImage src={member.src} alt={member.name} />
										<AvatarFallback>{member.initials}</AvatarFallback>
									</Avatar>
									<div className="min-w-0 flex-1">
										<p className="truncate text-sm font-medium">
											{member.name}
										</p>
										<p className="text-fg-tertiary truncate text-xs">
											{member.role}
										</p>
									</div>
								</div>
							</HoverCardTrigger>
							<HoverCardContent>
								<div className="flex items-center gap-3">
									<Avatar className="bg-info border-soft border">
										<AvatarImage src={member.src} alt={member.name} />
										<AvatarFallback>{member.initials}</AvatarFallback>
									</Avatar>
									<div className="min-w-0">
										<p className="text-sm font-semibold">{member.name}</p>
										<p className="text-fg-secondary text-xs">{member.role}</p>
									</div>
								</div>
								<p className="text-fg-tertiary mt-2 text-xs">
									Authorized to approve outgoing treasury payouts up to $50,000.
								</p>
							</HoverCardContent>
						</HoverCard>
					))}
				</div>

				<Divider />

				<div className="bg-fill1/50 flex items-center justify-between rounded-lg px-3 py-2.5">
					<div>
						<p className="text-sm font-medium">Ledger Sync</p>
						<p className="text-fg-tertiary text-xs">
							Reconciling latest transfers...
						</p>
					</div>
					<Spinner className="text-primary shrink-0" />
				</div>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Verification Code (OTP Field)
// ──────────────────────────────────────────────
function VerificationCodeCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Two-Factor Verification
				</CardTitle>
				<CardDescription>
					Enter the 4-digit code sent to your authenticator app.
				</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-1 flex-col gap-4">
				<Field>
					<FieldLabel htmlFor="transfer-amount">Transfer Amount</FieldLabel>
					<CurrencyInput
						id="transfer-amount"
						prefix="$"
						defaultValue="2500"
						placeholder="$0.00"
					/>
				</Field>
				<Field>
					<FieldLabel>Security Code</FieldLabel>
					<OTPField defaultValue="48" aria-label="Security code">
						<OTPInput aria-label="Digit 1" />
						<OTPInput aria-label="Digit 2" />
						<OTPInput aria-label="Digit 3" />
						<OTPInput aria-label="Digit 4" />
					</OTPField>
				</Field>
				<p className="text-fg-tertiary text-xs">
					Code refreshes automatically every 30 seconds.
				</p>
			</CardContent>
			<CardFooter>
				<Button className="w-full">Verify Transfer</Button>
			</CardFooter>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Display Controls (Toggle + Toggle Group)
// ──────────────────────────────────────────────
function DisplayControlsCard() {
	const [range, setRange] = useState("month")

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Report Controls
				</CardTitle>
				<CardDescription>
					Customize statement layout and timeframe.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Quick Toggles
					</p>
					<div className="flex flex-wrap items-center gap-2">
						<Toggle defaultPressed aria-label="Toggle bold">
							<Bold />
							Bold
						</Toggle>
						<Toggle aria-label="Toggle italic">
							<Italic />
							Italic
						</Toggle>
						<Toggle aria-label="Pin summary">
							<Pin />
							Pin
						</Toggle>
					</div>
				</div>

				<Divider />

				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Timeframe
					</p>
					<ToggleGroup
						type="single"
						value={range}
						onValueChange={(value) => {
							if (value) setRange(value)
						}}
						aria-label="Report timeframe">
						<ToggleGroupItem value="day">Day</ToggleGroupItem>
						<ToggleGroupItem value="week">Week</ToggleGroupItem>
						<ToggleGroupItem value="month">Month</ToggleGroupItem>
					</ToggleGroup>
				</div>

				<Divider />

				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Popover &amp; Tooltip
					</p>
					<div className="flex flex-wrap items-center gap-2">
						<Popover>
							<PopoverTrigger asChild>
								<Button size="sm" variant="outline" color="neutral">
									Quick Limits
								</Button>
							</PopoverTrigger>
							<PopoverContent align="start" className="w-64 space-y-2">
								<p className="text-fg text-sm font-medium">
									Daily transfer cap
								</p>
								<p className="text-fg-secondary text-xs">
									Standard accounts can transfer up to $25,000 per day without
									manual review.
								</p>
							</PopoverContent>
						</Popover>
						<Tooltip>
							<TooltipTrigger asChild>
								<Button size="sm" variant="outline" color="neutral">
									Fee Info
								</Button>
							</TooltipTrigger>
							<TooltipContent>Zero wire fees on Pro accounts</TooltipContent>
						</Tooltip>
					</div>
				</div>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Navigation & Tabs (Menubar + NavigationMenu + Tabs)
// ──────────────────────────────────────────────
function NavigationPreviewCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Navigation &amp; Tabs
				</CardTitle>
				<CardDescription>
					Menubar, navigation links, and view tabs.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Menubar
					</p>
					<Menubar className="w-fit">
						<MenubarMenu>
							<MenubarTrigger>File</MenubarTrigger>
							<MenubarContent>
								<MenubarItem>New Statement</MenubarItem>
								<MenubarItem>Export CSV</MenubarItem>
								<MenubarSeparator />
								<MenubarItem>Print</MenubarItem>
							</MenubarContent>
						</MenubarMenu>
						<MenubarMenu>
							<MenubarTrigger>View</MenubarTrigger>
							<MenubarContent>
								<MenubarItem>Compact</MenubarItem>
								<MenubarItem>Detailed</MenubarItem>
							</MenubarContent>
						</MenubarMenu>
					</Menubar>
				</div>

				<Divider />

				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Navigation Menu
					</p>
					<NavigationMenu viewport={false}>
						<NavigationMenuList>
							<NavigationMenuItem>
								<NavigationMenuTrigger>Accounts</NavigationMenuTrigger>
								<NavigationMenuContent align="left">
									<div className="flex w-44 flex-col gap-1">
										<NavigationMenuLink href="#checking">
											<span className="font-medium">Checking</span>
											<span className="text-fg-secondary text-xs">
												Everyday balance &amp; cards
											</span>
										</NavigationMenuLink>
										<NavigationMenuLink href="#savings">
											<span className="font-medium">Savings</span>
											<span className="text-fg-secondary text-xs">
												High-yield reserve vault
											</span>
										</NavigationMenuLink>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuTrigger>Transfers</NavigationMenuTrigger>
								<NavigationMenuContent align="left">
									<div className="flex w-44 flex-col gap-1">
										<NavigationMenuLink href="#wire">
											<span className="font-medium">Wire Transfer</span>
											<span className="text-fg-secondary text-xs">
												Same-day domestic &amp; FX
											</span>
										</NavigationMenuLink>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
				</div>

				<Divider />

				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Tabs
					</p>
					<Tabs defaultValue="overview" className="w-full">
						<TabsList>
							<TabsTrigger value="overview">Overview</TabsTrigger>
							<TabsTrigger value="activity">Activity</TabsTrigger>
							<TabsTrigger value="limits">Limits</TabsTrigger>
						</TabsList>
						<TabsContent value="overview" className="text-fg-secondary text-xs">
							Active account summary and net balance.
						</TabsContent>
						<TabsContent value="activity" className="text-fg-secondary text-xs">
							Recent card and ACH transactions.
						</TabsContent>
						<TabsContent value="limits" className="text-fg-secondary text-xs">
							Daily transfer and withdrawal thresholds.
						</TabsContent>
					</Tabs>
				</div>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Workspace Panels (Sidebar + Resizable)
// ──────────────────────────────────────────────
function WorkspacePanelsCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Workspace Panels
				</CardTitle>
				<CardDescription>
					Sidebar navigation and resizable split panes.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Sidebar
					</p>
					<SidebarProvider className="min-h-0">
						<Sidebar
							collapsible="none"
							className="border-border h-auto w-full rounded-lg border">
							<SidebarContent>
								<SidebarGroup>
									<SidebarGroupContent>
										<SidebarMenu>
											<SidebarMenuItem>
												<SidebarMenuButton size="sm" isActive>
													<LayoutDashboard className="size-4" />
													<span>Overview</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
											<SidebarMenuItem>
												<SidebarMenuButton size="sm">
													<CreditCard className="size-4" />
													<span>Cards</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										</SidebarMenu>
									</SidebarGroupContent>
								</SidebarGroup>
							</SidebarContent>
						</Sidebar>
					</SidebarProvider>
				</div>

				<Divider />

				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Resizable
					</p>
					<ResizableGroup
						orientation="horizontal"
						className="border-border h-20 rounded-lg border">
						<ResizablePanel defaultSize={50}>
							<div className="flex h-full items-center justify-center p-2 text-xs font-medium">
								Left
							</div>
						</ResizablePanel>
						<ResizableSeparator />
						<ResizablePanel defaultSize={50}>
							<div className="flex h-full items-center justify-center p-2 text-xs font-medium">
								Right
							</div>
						</ResizablePanel>
					</ResizableGroup>
				</div>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Media & Details (Aspect Ratio + Collapsible)
// ──────────────────────────────────────────────
function MediaDetailsCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Media &amp; Details
				</CardTitle>
				<CardDescription>
					Aspect-ratio frames and collapsible notes.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Aspect Ratio
					</p>
					<AspectRatio className="border-border bg-fill1 flex items-center justify-center rounded-lg border">
						<span className="text-fg-secondary text-xs font-medium">
							Media Preview
						</span>
					</AspectRatio>
				</div>

				<Divider />

				<div className="space-y-2">
					<p className="text-fg-tertiary text-xs font-medium tracking-widest uppercase">
						Collapsible
					</p>
					<Collapsible defaultOpen className="space-y-2">
						<CollapsibleTrigger asChild>
							<Button size="sm" variant="outline" color="neutral">
								Toggle Details
							</Button>
						</CollapsibleTrigger>
						<CollapsibleContent className="border-border bg-fill1 rounded-lg border p-3 text-xs">
							<p className="text-fg-secondary">
								Wire routing #021000021 · Instant ACH enabled.
							</p>
						</CollapsibleContent>
					</Collapsible>
				</div>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Account FAQ (Accordion)
// ──────────────────────────────────────────────
function AccountFaqCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">Billing FAQ</CardTitle>
				<CardDescription>
					Common payout and settlement questions.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<Accordion type="single" collapsible defaultValue="faq-1">
					<AccordionItem value="faq-1">
						<AccordionTrigger>When do payouts settle?</AccordionTrigger>
						<AccordionContent>
							Standard transfers settle within 1–2 business days.
						</AccordionContent>
					</AccordionItem>
					<AccordionItem value="faq-2">
						<AccordionTrigger>Are wire fees included?</AccordionTrigger>
						<AccordionContent>
							Domestic ACH transfers are free; international wires incur a flat
							fee.
						</AccordionContent>
					</AccordionItem>
					<AccordionItem value="faq-3">
						<AccordionTrigger>Can I change currencies?</AccordionTrigger>
						<AccordionContent>
							Yes, update your settlement currency anytime in Payout Threshold.
						</AccordionContent>
					</AccordionItem>
				</Accordion>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Account Notices (Alert)
// ──────────────────────────────────────────────
function AccountNoticesCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Account Notices
				</CardTitle>
				<CardDescription>Live system and compliance alerts.</CardDescription>
			</CardHeader>
			<CardContent className="space-y-3">
				<Alert>
					<AlertIcon>
						<Info className="size-4" />
					</AlertIcon>
					<AlertContent>
						<AlertTitle>Payout schedule updated</AlertTitle>
						<AlertDescription>
							Next weekly disbursement runs Friday at 9:00 AM UTC.
						</AlertDescription>
					</AlertContent>
				</Alert>
				<Alert color="warning">
					<AlertIcon>
						<Info className="size-4" />
					</AlertIcon>
					<AlertContent>
						<AlertTitle>Tax form pending</AlertTitle>
						<AlertDescription>
							Verify your W-9 details before month-end to avoid holds.
						</AlertDescription>
					</AlertContent>
				</Alert>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Quick Actions (Dialog + AlertDialog)
// ──────────────────────────────────────────────
function QuickDialogsCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base font-semibold">
					Account Actions
				</CardTitle>
				<CardDescription>
					Preview Dialog and Alert Dialog overlays.
				</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-1 flex-col gap-3">
				<div className="grid grid-cols-2 gap-2">
					<Dialog>
						<DialogTrigger asChild>
							<Button
								size="sm"
								variant="outline"
								color="neutral"
								className="w-full">
								Dialog
							</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Edit account label</DialogTitle>
								<DialogDescription>
									Update the display name shown on monthly statements.
								</DialogDescription>
							</DialogHeader>
							<Field>
								<FieldLabel htmlFor="dialog-account-name">
									Account Name
								</FieldLabel>
								<Input
									id="dialog-account-name"
									defaultValue="Primary Treasury"
								/>
							</Field>
							<DialogFooter>
								<DialogClose asChild>
									<Button variant="outline" color="neutral">
										Cancel
									</Button>
								</DialogClose>
								<DialogClose asChild>
									<Button>Save changes</Button>
								</DialogClose>
							</DialogFooter>
						</DialogContent>
					</Dialog>

					<AlertDialog>
						<AlertDialogTrigger asChild>
							<Button
								size="sm"
								variant="outline"
								color="error"
								className="w-full">
								Alert Dialog
							</Button>
						</AlertDialogTrigger>
						<AlertDialogContent>
							<AlertDialogHeader>
								<AlertDialogTitle>Revoke API credentials?</AlertDialogTitle>
								<AlertDialogDescription>
									Active integrations using this key will stop receiving payout
									webhooks immediately.
								</AlertDialogDescription>
							</AlertDialogHeader>
							<AlertDialogFooter>
								<AlertDialogCancel asChild>
									<Button variant="outline" color="neutral">
										Cancel
									</Button>
								</AlertDialogCancel>
								<AlertDialogAction asChild>
									<Button color="error">Revoke key</Button>
								</AlertDialogAction>
							</AlertDialogFooter>
						</AlertDialogContent>
					</AlertDialog>

					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								size="sm"
								variant="outline"
								color="neutral"
								className="w-full">
								Dropdown
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuItem>Download PDF</DropdownMenuItem>
							<DropdownMenuItem>Share report</DropdownMenuItem>
							<DropdownMenuDivider />
							<DropdownMenuCheckboxItem checked>
								Include pending items
							</DropdownMenuCheckboxItem>
						</DropdownMenuContent>
					</DropdownMenu>

					<Drawer>
						<DrawerTrigger asChild>
							<Button
								size="sm"
								variant="outline"
								color="neutral"
								className="w-full">
								Drawer
							</Button>
						</DrawerTrigger>
						<DrawerContent className="w-80">
							<DrawerHeader>
								<DrawerTitle>Payout Details</DrawerTitle>
								<DrawerDescription>
									Review your upcoming automated settlement.
								</DrawerDescription>
							</DrawerHeader>
							<DrawerBody className="text-fg-secondary text-sm">
								Scheduled transfer of $2,500.00 to Primary Treasury on Friday at
								9:00 AM UTC.
							</DrawerBody>
							<DrawerFooter>
								<DrawerClose>
									<Button variant="outline" color="neutral">
										Close
									</Button>
								</DrawerClose>
							</DrawerFooter>
						</DrawerContent>
					</Drawer>
				</div>

				<Divider />

				<Command>
					<CommandInput placeholder="Quick command..." />
					<CommandList>
						<CommandGroup heading="Actions">
							<CommandItem>Schedule payout</CommandItem>
							<CommandItem>Export statement</CommandItem>
							<CommandItem>Manage approvers</CommandItem>
						</CommandGroup>
					</CommandList>
				</Command>

				<ContextMenu>
					<ContextMenuTrigger className="border-border text-fg-secondary flex h-16 items-center justify-center rounded-lg border border-dashed text-xs">
						Right-click to preview Context Menu
					</ContextMenuTrigger>
					<ContextMenuContent>
						<ContextMenuItem>Copy account ID</ContextMenuItem>
						<ContextMenuItem>Export CSV</ContextMenuItem>
						<ContextMenuSeparator />
						<ContextMenuItem variant="error">Freeze account</ContextMenuItem>
					</ContextMenuContent>
				</ContextMenu>
			</CardContent>
		</Card>
	)
}

// ──────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────
export default function DashboardPage() {
	return (
		<div className="bg-elevation-negative min-h-screen p-6">
			<div className="mx-auto max-w-6xl space-y-6">
				<h1 className="text-2xl font-bold tracking-tight">
					Financial Dashboard
				</h1>

				<Banner>
					<BannerIcon>
						<Megaphone className="size-4" />
					</BannerIcon>
					<BannerContent>
						<BannerTitle>Instant payouts enabled</BannerTitle>
						<BannerDescription>
							Eligible accounts can now settle balances in under 30 minutes.
						</BannerDescription>
					</BannerContent>
				</Banner>

				{/* Themed Components Preview Row 1 */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<TeamSyncCard />
					<VerificationCodeCard />
					<DisplayControlsCard />
				</div>

				{/* Themed Components Preview Row 2 */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<NavigationPreviewCard />
					<AccountFaqCard />
					<AccountNoticesCard />
				</div>

				{/* Themed Components Preview Row 3 */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<WorkspacePanelsCard />
					<MediaDetailsCard />
					<QuickDialogsCard />
				</div>

				{/* Row 1 */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<BuyInvestmentCard />
					<PayoutThresholdCard />
					<SavingsTargetsCard />
				</div>

				{/* Row 2 */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<DistributeTrackCard />
					<ClaimableBalanceCard />
					<RecentTransactionsCard />
				</div>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<NotificationPreferencesCard />
					<RiskAllocationCard />
				</div>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<ContributionHistoryCard />
					<ScheduleCard />
					<PrivacySettingsCard />
				</div>
			</div>
		</div>
	)
}
