"use client"

import * as React from "react"
import {
	AppWindow,
	Compass,
	Flame,
	Globe,
	Laptop,
	LayoutGrid,
	type LucideIcon,
	Monitor,
	Smartphone,
	Tablet,
	TabletSmartphone,
} from "lucide-react"
import { Bar, BarChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader } from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs"

type TabKey = "devices" | "browsers" | "os" | "screens"

type VisitorRow = {
	label: string
	share: number
	visitors: number
	icon: LucideIcon
}

const TABS: Array<{ value: TabKey; label: string }> = [
	{ value: "devices", label: "Devices" },
	{ value: "browsers", label: "Browsers" },
	{ value: "os", label: "Operating systems" },
	{ value: "screens", label: "Screens" },
]

const tabData: Record<TabKey, VisitorRow[]> = {
	devices: [
		{ label: "Desktop", share: 58, visitors: 17513, icon: Monitor },
		{ label: "Mobile", share: 30, visitors: 9059, icon: Smartphone },
		{ label: "Tablet", share: 8, visitors: 2415, icon: Tablet },
		{ label: "Others", share: 4, visitors: 1208, icon: LayoutGrid },
	],
	browsers: [
		{ label: "Chrome", share: 64, visitors: 19325, icon: Globe },
		{ label: "Safari", share: 22, visitors: 6640, icon: Compass },
		{ label: "Firefox", share: 9, visitors: 2718, icon: Flame },
		{ label: "Edge", share: 5, visitors: 1512, icon: AppWindow },
	],
	os: [
		{ label: "macOS", share: 44, visitors: 13286, icon: Laptop },
		{ label: "Windows", share: 31, visitors: 9360, icon: Monitor },
		{ label: "iOS", share: 16, visitors: 4831, icon: Smartphone },
		{ label: "Android", share: 9, visitors: 2718, icon: TabletSmartphone },
	],
	screens: [
		{ label: "1440 × 900", share: 46, visitors: 13890, icon: Monitor },
		{ label: "1920 × 1080", share: 29, visitors: 8756, icon: Monitor },
		{ label: "390 × 844", share: 18, visitors: 5435, icon: Smartphone },
		{ label: "768 × 1024", share: 7, visitors: 2114, icon: Tablet },
	],
}

const chartConfig = {
	visitors: {
		label: "Visitors",
		color: "var(--color-chart-primary)",
	},
} satisfies ChartConfig

function VisitorBarShape(props: {
	x?: number
	y?: number
	width?: number
	height?: number
	background?: { x?: number; y?: number; width?: number; height?: number }
	payload?: VisitorRow
}) {
	const { x = 0, y = 0, width = 0, height = 0, background, payload } = props
	if (!payload) {
		return null
	}

	const Icon = payload.icon
	const fullWidth = background?.width ?? width
	const rightX = (background?.x ?? x) + fullWidth - 12

	return (
		<g>
			<rect
				x={x}
				y={y}
				width={Math.max(width, 0)}
				height={height}
				rx={8}
				ry={8}
				fill="var(--color-visitors)"
				opacity={0.16}
			/>
			<Icon
				x={x + 12}
				y={y + (height - 16) / 2}
				width={16}
				height={16}
				className="text-fg-primary"
			/>
			<text
				x={x + 36}
				y={y + height / 2}
				dominantBaseline="central"
				className="fill-fg text-sm font-medium">
				{payload.label}
			</text>
			<text
				x={rightX}
				y={y + height / 2}
				textAnchor="end"
				dominantBaseline="central"
				className="fill-fg text-sm font-semibold tabular-nums">
				{payload.share}%
			</text>
		</g>
	)
}

function VisitorsTooltip({
	active,
	payload,
}: {
	active?: boolean
	payload?: Array<{
		payload?: VisitorRow
	}>
}) {
	if (!active || !payload?.length) {
		return null
	}

	const point = payload[0]?.payload
	if (!point) {
		return null
	}

	return (
		<div className="border-soft bg-bg flex min-w-44 flex-col gap-1.5 rounded-xl border px-3 py-2.5 shadow-[0_4px_12px_0_rgba(25,24,27,0.08)]">
			<span className="text-fg-secondary text-xs font-medium">
				{point.label}
			</span>
			<div className="flex flex-col gap-1">
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-2">
						<span
							className="size-2.5 shrink-0 rounded-[3px]"
							style={{ backgroundColor: "var(--color-visitors)" }}
						/>
						<span className="text-fg-secondary text-xs font-medium">
							{chartConfig.visitors.label}
						</span>
					</div>
					<span className="text-fg text-xs font-medium tabular-nums">
						{point.visitors.toLocaleString()} ({point.share}%)
					</span>
				</div>
			</div>
		</div>
	)
}

export default function BarChartTabs() {
	const [tab, setTab] = React.useState<TabKey>("devices")
	const data = tabData[tab]

	return (
		<Card className="border-soft flex h-90 w-full max-w-135 shrink-0 flex-col items-start gap-0 overflow-hidden rounded-xl border p-0 shadow-[0_4px_8px_0_rgba(25,24,27,0.08)]">
			<CardHeader className="flex w-full flex-row items-start justify-between gap-4 px-5 pt-5 pb-0">
				<div className="flex flex-col gap-1">
					<h4 className="text-fg-secondary text-sm font-medium">
						Website visitors
					</h4>
					<span className="heading-5">30.2k</span>
				</div>
			</CardHeader>

			<Tabs
				value={tab}
				onValueChange={(value) => setTab(value as TabKey)}
				className="flex min-h-0 w-full flex-1 flex-col gap-0">
				<div className="border-soft mt-2 flex w-full items-center border-b px-5">
					<div className="relative -mb-px min-w-0 flex-1">
						<TabsList
							variant="open"
							className="w-full min-w-0 pr-6 data-[orientation=horizontal]:h-10 data-[orientation=horizontal]:gap-5 data-[orientation=horizontal]:border-b-0">
							{TABS.map((item) => (
								<TabsTrigger
									key={item.value}
									value={item.value}
									className="h-10 px-0 text-sm">
									{item.label}
								</TabsTrigger>
							))}
						</TabsList>
						<div
							aria-hidden="true"
							className="from-elevation-level1 pointer-events-none absolute inset-y-0 right-0 bottom-px w-8 bg-gradient-to-l to-transparent"
						/>
					</div>
				</div>

				<CardContent className="flex min-h-0 w-full flex-1 flex-col gap-2 px-5 pt-3 pb-4">
					<div className="flex w-full justify-end">
						<span className="text-fg-tertiary text-xs font-medium tracking-wider uppercase">
							Visitors
						</span>
					</div>

					<ChartContainer
						config={chartConfig}
						initialDimension={{ width: 500, height: 185 }}
						className="aspect-auto min-h-0 w-full flex-1">
						<BarChart
							key={tab}
							accessibilityLayer
							data={data}
							layout="vertical"
							margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
							barCategoryGap={8}>
							<XAxis
								type="number"
								dataKey="share"
								hide
								domain={[0, "dataMax"]}
							/>
							<YAxis type="category" dataKey="label" hide />
							<ChartTooltip cursor={false} content={<VisitorsTooltip />} />
							<Bar
								dataKey="share"
								barSize={38}
								background={{ fill: "transparent" }}
								shape={<VisitorBarShape />}
							/>
						</BarChart>
					</ChartContainer>
				</CardContent>
			</Tabs>
		</Card>
	)
}
