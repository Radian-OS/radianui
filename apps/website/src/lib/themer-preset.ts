import React from "react"
import { useThemerStore } from "./themer-store"

export function useThemerPreset() {
	const params = useThemerStore((state) => state.params)
	const setParams = useThemerStore((state) => state.setParams)

	return [params, setParams] as const
}

export function getThemerStyleClasses({
	style,
	radius,
	controlRadius,
}: Pick<
	ReturnType<typeof useThemerPreset>[0],
	"style" | "radius" | "controlRadius"
>) {
	return [
		"style-default",
		...(style !== "default" ? [`style-${style}`] : []),
		...(radius === "default" ? [] : ["style-theme-radius"]),
		...(controlRadius === "default" ? [] : ["style-theme-control-radius"]),
	]
}

export function isShuffleAllShortcut(event: KeyboardEvent) {
	if (
		event.repeat ||
		event.metaKey ||
		event.ctrlKey ||
		event.altKey ||
		event.key.toLowerCase() !== "s"
	) {
		return false
	}
	const target = event.target as HTMLElement | null
	return !(
		target?.isContentEditable ||
		target?.closest("input, textarea, select, [contenteditable='true']")
	)
}
