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
			"Shows area below the line to highlight trends, growth or volume changes over time.",
		link: "/docs/components/charts/area-chart",
		thumbnail: <AreaChartThumbnail />,
	},
	{
		name: "Bar Chart",
		description:
			"Compares values across categories to highlight differences, rankings or patterns.",
		link: "/docs/components/charts/bar-chart",
		thumbnail: <BarChartThumbnail />,
	},
	{
		name: "Donut Chart",
		description:
			"A pie chart with a hollow center that you can use to display a summary value or label.",
		link: "/docs/components/charts/donut-chart",
		thumbnail: <DonutChartThumbnail />,
	},
	{
		name: "Line Chart",
		description:
			"Shows changes over time to highlight trends, growth, decline or fluctuations.",
		link: "/docs/components/charts/line-chart",
		thumbnail: <LineChartThumbnail />,
	},
	{
		name: "Pie Chart",
		description:
			"Shows parts of a whole to compare proportions, percentages or category shares.",
		link: "/docs/components/charts/pie-chart",
		thumbnail: <PieChartThumbnail />,
	},
	{
		name: "Radar Chart",
		description:
			"Compares multiple variables to highlight strength, weaknesses or performance.",
		link: "/docs/components/charts/radar-chart",
		thumbnail: <RadarChartThumbnail />,
	},
	{
		name: "Heatmap Chart",
		description:
			"Shows parts of a whole to compare proportions, percentages or category shares.",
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
