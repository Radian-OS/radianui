export const STYLES = [
	{
		value: "default",
		name: "Default",
		description: "Clear and balanced style",
	},
	{
		value: "sera",
		name: "Sera",
		description: "Flat design without shadows and square corners",
	},
	{
		value: "material",
		name: "Material",
		description: "Material Design style with outlined floating field labels",
	},
	{
		value: "neptune",
		name: "Neptune",
		description:
			"Wise Design System style with pill actions and bordered cards",
	},
	{
		value: "encore",
		name: "Encore",
		description: "Spotify Encore style with hover-reveal media sliders",
	},
	{
		value: "airbnb",
		name: "Airbnb",
		description: "Airbnb style with filled controls and clean range sliders",
	},
] as const

export type Style = (typeof STYLES)[number]
export type StyleValue = Style["value"]
