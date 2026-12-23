import {
	BANNER_PADDING_PRESETS,
	BANNER_RADIUS_PRESETS,
	type BannerConfig,
} from "@/registry/component-presets/banner-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setRadiusClass,
	setVariantDefaults,
} from "./transform-variants"

export function transformBannerCode(
	sourceCode: string,
	config?: Partial<BannerConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"banner.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const banner = getVariantCall(source, "bannerVariants")
	const { variant, radius, padding } = config

	setVariantDefaults(banner, undefined, variant)

	const baseClasses = banner
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)
	if (baseClasses) {
		let value = baseClasses.getLiteralValue()
		if (radius) {
			value = setRadiusClass(value, BANNER_RADIUS_PRESETS[radius])
		}
		if (padding) {
			const px = BANNER_PADDING_PRESETS[padding]
			value = value
				.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
				.trim()
		}
		baseClasses.setLiteralValue(value)
	}

	return source.getText()
}
