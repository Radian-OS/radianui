"use client"

import { Pie, PieChart } from "recharts"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/registry/ui/card"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
} from "@/registry/ui/chart"

const shipments2026 = [
	{
		brand: "apple",
		label: "Apple",
		shipments: 310.4,
		fill: "var(--color-primary)",
	},
	{
		brand: "samsung",
		label: "Samsung",
		shipments: 392.1,
		fill: "var(--color-primary-hover)",
	},
	{
		brand: "xiaomi",
		label: "Xiaomi",
		shipments: 280.5,
		fill: "var(--color-primary-border)",
	},
	{
		brand: "vivo",
		label: "Vivo",
		shipments: 175.2,
		fill: "var(--color-primary-border)",
	},
	{
		brand: "others",
		label: "Others Brands",
		shipments: 320.8,
		fill: "var(--color-primary-accent)",
	},
]

const shipments2027 = [
	{
		brand: "apple",
		label: "Apple",
		shipments: 503.7,
		fill: "var(--color-primary)",
	},
	{
		brand: "samsung",
		label: "Samsung",
		shipments: 428.4,
		fill: "var(--color-primary-hover)",
	},
	{
		brand: "xiaomi",
		label: "Xiaomi",
		shipments: 215.6,
		fill: "var(--color-primary-border)",
	},
	{
		brand: "vivo",
		label: "Vivo",
		shipments: 185.0,
		fill: "var(--color-primary-focus)",
	},
	{
		brand: "others",
		label: "Others Brands",
		shipments: 182.3,
		fill: "var(--color-primary-accent)",
	},
]

const chartConfig = {
	y2026: {
		label: "2026",
	},
	y2027: {
		label: "2027",
	},
	apple: {
		label: "Apple",
		color: "var(--color-primary)",
	},
	samsung: {
		label: "Samsung",
		color: "var(--color-primary-hover)",
	},
	xiaomi: {
		label: "Xiaomi",
		color: "var(--color-primary-border)",
	},
	vivo: {
		label: "Vivo",
		color: "var(--color-primary-focus)",
	},
	others: {
		label: "Others Brands",
		color: "var(--color-primary-accent)",
	},
} satisfies ChartConfig

const legendItems = [
	{ key: "apple", label: "Apple", color: chartConfig.apple.color },
	{ key: "samsung", label: "Samsung", color: chartConfig.samsung.color },
	{ key: "xiaomi", label: "Xiaomi", color: chartConfig.xiaomi.color },
	{ key: "vivo", label: "Vivo", color: chartConfig.vivo.color },
	{ key: "others", label: "Others Brands", color: chartConfig.others.color },
]

export default function PieChartStacked() {
	return (
		<Card className="border-soft bg-bg flex w-full max-w-100 shrink-0 flex-col items-center gap-6 rounded-xl border p-5 shadow-none">
			<CardHeader className="flex w-full flex-col items-start gap-1 p-0">
				<CardTitle className="text-fg text-base font-semibold">
					Smartphone Market Share
				</CardTitle>
				<CardDescription className="text-fg-secondary text-sm">
					Global shipments by brand, 2026 vs. 2027
				</CardDescription>
			</CardHeader>

			<CardContent className="flex w-full items-center justify-center p-0">
				<ChartContainer
					config={chartConfig}
					initialDimension={{ width: 176, height: 176 }}
					className="aspect-square size-44 shrink-0">
					<PieChart>
						<ChartTooltip
							cursor={false}
							content={({ active, payload }) => {
								if (!active || !payload?.length) return null
								const item = payload[0]
								const data = item.payload as {
									label: string
									shipments: number
									fill: string
								}
								const year =
									item.name === "y2026" || item.dataKey === "shipments"
										? payload[0]?.payload?.year || "2027"
										: "2027"
								return (
									<div className="border-soft bg-bg flex min-w-36 flex-col gap-1.5 rounded-lg border px-3 py-2 shadow-md">
										<span className="text-fg-secondary text-xs font-medium">
											{year}
										</span>
										<div className="flex items-center justify-between gap-4">
											<div className="flex items-center gap-2">
												<span
													className="size-2.5 shrink-0 rounded-[3px]"
													style={{ backgroundColor: data.fill }}
												/>
												<span className="text-fg-secondary text-xs">
													{data.label}
												</span>
											</div>
											<span className="text-fg text-xs font-medium tabular-nums">
												{data.shipments}M
											</span>
										</div>
									</div>
								)
							}}
						/>
						<Pie
							data={shipments2026.map((d) => ({ ...d, year: "2026" }))}
							dataKey="shipments"
							nameKey="label"
							outerRadius={56}
							startAngle={90}
							endAngle={-270}
							stroke="none"
						/>
						<Pie
							data={shipments2027.map((d) => ({ ...d, year: "2027" }))}
							dataKey="shipments"
							nameKey="label"
							innerRadius={64}
							outerRadius={84}
							startAngle={90}
							endAngle={-270}
							stroke="none"
						/>
					</PieChart>
				</ChartContainer>
			</CardContent>

			<CardFooter className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 p-0">
				{legendItems.map((item) => (
					<div key={item.key} className="flex items-center gap-1.5">
						<span
							className="size-2.5 shrink-0 rounded-[3px]"
							style={{ backgroundColor: item.color }}
						/>
						<span className="text-fg-secondary text-xs">{item.label}</span>
					</div>
				))}
			</CardFooter>
		</Card>
	)
}
