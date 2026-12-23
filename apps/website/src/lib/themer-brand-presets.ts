import { useTheme } from "next-themes"
import { useThemerPreset } from "@/lib/themer-preset"
import { type ThemerConfig } from "@/registry/config"
import {
	type BrandPresetFundamentals,
	isThemerBrandPreset,
	THEMER_BRAND_PRESETS,
} from "./themer-brand-presets-data"

export { isThemerBrandPreset }

export function getActiveThemerBrandPreset(
	params: ThemerConfig,
	requireBaseColor = false
) {
	if (
		params.componentOverrides.length > 0 ||
		Object.values(params.components ?? {}).some(Boolean)
	) {
		return undefined
	}

	return Object.entries<Partial<BrandPresetFundamentals>>(
		THEMER_BRAND_PRESETS
	).find(
		([, preset]) =>
			(!requireBaseColor || preset.baseColor !== undefined) &&
			(Object.keys(preset) as (keyof BrandPresetFundamentals)[]).every(
				(key) => {
					const value = preset[key]
					if (key === "extraColorSchemes") {
						return (
							preset.extraColorSchemes !== undefined &&
							preset.extraColorSchemes.length ===
								params.extraColorSchemes.length &&
							preset.extraColorSchemes.every(
								(color, i) =>
									color.toLowerCase() ===
									params.extraColorSchemes[i].toLowerCase()
							)
						)
					}
					if (key === "primaryColor")
						return (
							preset.primaryColor?.toLowerCase() ===
							params.primaryColor.toLowerCase()
						)
					return value === params[key]
				}
			)
	)?.[0]
}

export function useThemerBrandPresets() {
	const [params, setParams] = useThemerPreset()
	const { setTheme } = useTheme()

	return {
		activeBrand: getActiveThemerBrandPreset(params),
		applyBrand: (id: string) => {
			if (!isThemerBrandPreset(id)) return
			const preset = THEMER_BRAND_PRESETS[id]
			setParams({ style: "default", ...preset })
			if ("defaultTheme" in preset) setTheme(preset.defaultTheme)
		},
	}
}
