"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { AreaChartThumbnail } from "@/components/charts/area-chart"
import { BarChartThumbnail } from "@/components/charts/bar-chart"
import { DonutChartThumbnail } from "@/components/charts/donut-chart"
import { HeatmapChartThumbnail } from "@/components/charts/heatmap-chart"
import { LineChartThumbnail } from "@/components/charts/line-chart"
import { PieChartThumbnail } from "@/components/charts/pie-chart"
import { RadarChartThumbnail } from "@/components/charts/radar-chart"

interface ChartItem {
	name: string
	description: string
	link: string
	thumbnail: ReactNode
}

const charts: ChartItem[] = [
	{
		name: "Area Chart",
		description:
			"Show the magnitude of a trend over time with a filled line or stacked areas.",
		link: "/docs/components/charts/area-chart",
		thumbnail: <AreaChartThumbnail />,
	},
	{
		name: "Bar Chart",
		description:
			"Compare categories with horizontal, grouped, or stacked bars.",
		link: "/docs/components/charts/bar-chart",
		thumbnail: <BarChartThumbnail />,
	},
	{
		name: "Donut Chart",
		description:
			"Show each category's share with room for a total in the center.",
		link: "/docs/components/charts/donut-chart",
		thumbnail: <DonutChartThumbnail />,
	},
	{
		name: "Line Chart",
		description:
			"Track a time series or compare several trends on the same axis.",
		link: "/docs/components/charts/line-chart",
		thumbnail: <LineChartThumbnail />,
	},
	{
		name: "Pie Chart",
		description: "Show how a few categories add up to one total.",
		link: "/docs/components/charts/pie-chart",
		thumbnail: <PieChartThumbnail />,
	},
	{
		name: "Radar Chart",
		description: "Compare profiles across several metrics on a spider chart.",
		link: "/docs/components/charts/radar-chart",
		thumbnail: <RadarChartThumbnail />,
	},
	{
		name: "Heatmap Chart",
		description:
			"Find busy times in a day-by-hour grid or track daily activity on a contribution calendar.",
		link: "/docs/components/charts/heatmap-chart",
		thumbnail: <HeatmapChartThumbnail />,
	},
]

export default function ChartList() {
	return (
		<div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
			{charts.map((item) => (
				<Link
					key={item.name}
					href={item.link}
					className="bg-bg border-soft flex cursor-pointer flex-col gap-2 rounded-xl border p-2 hover:shadow-sm">
					<div className="border-soft bg-fill1-alpha h-52 w-full overflow-clip rounded-lg border">
						{item.thumbnail}
					</div>
					<div className="flex flex-col gap-1 p-2">
						<span className="text-fg text-sm font-medium">{item.name}</span>
						<p className="text-fg-secondary text-sm font-normal">
							{item.description}
						</p>
					</div>
				</Link>
			))}
		</div>
	)
}
