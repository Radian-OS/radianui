import {
	SLIDER_RADIUS_PRESETS,
	SLIDER_SIZE_PRESETS,
	type SliderConfig,
} from "@/registry/component-presets/slider-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformSliderCode(
	sourceCode: string,
	config?: Partial<SliderConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"slider.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, size } = config

	const sliderFn = source.getFunction("Slider")
	const thumbFn = source.getFunction("SliderThumb")

	const trackCn = sliderFn
		?.getDescendantsOfKind(SyntaxKind.JsxOpeningElement)
		.find((el) => el.getTagNameNode().getText() === "SliderPrimitive.Track")
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")

	const trackBaseLit = trackCn
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)
	const trackVerticalLit = trackCn
		?.getArguments()[1]
		?.asKind(SyntaxKind.StringLiteral)

	const thumbLit = thumbFn
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)

	if (radius) {
		const r = SLIDER_RADIUS_PRESETS[radius]
		if (trackBaseLit) {
			trackBaseLit.setLiteralValue(
				setRadiusClass(trackBaseLit.getLiteralValue(), r)
			)
		}
		if (thumbLit) {
			thumbLit.setLiteralValue(setRadiusClass(thumbLit.getLiteralValue(), r))
		}
	}

	if (size) {
		const { track, thumb } = SLIDER_SIZE_PRESETS[size]
		if (trackBaseLit) {
			trackBaseLit.setLiteralValue(
				trackBaseLit
					.getLiteralValue()
					.replace(/(?:^|\s)h-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` h-[${track}px]`)
					.trim()
			)
		}
		if (trackVerticalLit) {
			trackVerticalLit.setLiteralValue(
				trackVerticalLit
					.getLiteralValue()
					.replace(
						/data-\[orientation=vertical\]:w-(?:\[[^\]]+\]|[\d.]+)/,
						`data-[orientation=vertical]:w-[${track}px]`
					)
			)
		}
		if (thumbLit) {
			thumbLit.setLiteralValue(
				thumbLit
					.getLiteralValue()
					.replace(
						/(?:^|\s)size-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
						` size-[${thumb}px]`
					)
					.trim()
			)
		}
	}

	return source.getText()
}
