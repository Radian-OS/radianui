const STANDARD_BASE_COLORS = [
	{
		value: "default",
		name: "Cool Gray (Default)",
		type: "registry:color",
		cssVars: {
			// Don't fill these values, they will be inherited from the globals.css file. This is just a placeholder to make sure the registry works correctly.
			light: {},
			dark: {},
		},
	},
	{
		value: "warm-gray",
		name: "Warm Gray",
		type: "registry:color",
		cssVars: {
			light: {
				"--color-bg": "oklch(1 0 0)",
				"--color-fill1": "oklch(0.976438 0.0016881 31.0471)",
				"--color-fill2": "oklch(0.952741 0.00340176 31.0499)",
				"--color-fill3": "oklch(0.936866 0.00455921 31.0521)",
				"--color-fill4": "oklch(0.904924 0.00691253 31.0574)",

				"--color-fg": "oklch(0.275334 0.0127129 31.2025)",
				"--color-fg-secondary": "oklch(0.569268 0.0319671 31.2587)",
				"--color-fg-tertiary": "oklch(0.67312 0.0252973 31.1597)",
				"--color-fg-disabled": "oklch(0.70722 0.0224106 31.1335)",
				"--color-fg-inverse": "oklch(1 0 0)",

				"--color-soft": "oklch(0.936866 0.00455921 31.0521)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.315 0.0154 31.2), transparent 88%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.315 0.0154 31.2), transparent 92%)",
				"--color-border": "oklch(0.904924 0.00691253 31.0574)",

				"--color-elevation-negative": "oklch(0.976438 0.0016881 31.0471)",
				"--color-elevation-level1": "oklch(1 0 0)",
				"--color-elevation-level2": "oklch(1 0 0)",

				"--color-white-inverse": "oklch(1 0 0)",
				"--color-black-inverse": "oklch(0.144198 0.00372005 31.7235)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.41 0.0216 31.2), transparent 96%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.41 0.0216 31.2), transparent 92%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.41 0.0216 31.2), transparent 88%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.41 0.0216 31.2), transparent 84%)",
			},
			dark: {
				"--color-bg": "oklch(0.144198 0.00372005 31.7235)",
				"--color-fill1": "oklch(0.190341 0.00693355 31.1543)",
				"--color-fill2": "oklch(0.233804 0.00991229 31.183)",
				"--color-fill3": "oklch(0.275334 0.0127129 31.2025)",
				"--color-fill4": "oklch(0.315354 0.015382 31.2165)",

				"--color-fg": "oklch(0.976438 0.0016881 31.0471)",
				"--color-fg-secondary": "oklch(0.67312 0.0252973 31.1597)",
				"--color-fg-tertiary": "oklch(0.569268 0.0319671 31.2587)",
				"--color-fg-disabled": "oklch(0.500252 0.0274981 31.2517)",
				"--color-fg-inverse": "oklch(0.233804 0.00991229 31.183)",

				"--color-soft": "oklch(0.233804 0.00991229 31.183)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.315 0.0154 31.2), transparent 84%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.315 0.0154 31.2), transparent 88%)",
				"--color-border": "oklch(0.275334 0.0127129 31.2025)",

				"--color-elevation-negative": "oklch(0 0 0)",
				"--color-elevation-level1": "oklch(0.190341 0.00693355 31.1543)",
				"--color-elevation-level2": "oklch(0.275334 0.0127129 31.2025)",

				"--color-white-inverse": "oklch(0.144198 0.00372005 31.7235)",
				"--color-black-inverse": "oklch(1 0 0)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.818 0.0932 31.7), transparent 90%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.818 0.0932 31.7), transparent 88%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.818 0.0932 31.7), transparent 84%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.818 0.0932 31.7), transparent 80%)",
			},
		},
	},
	{
		value: "neutral-gray",
		name: "Neutral Gray",
		type: "registry:color",
		cssVars: {
			light: {
				"--color-bg": "oklch(1 0 0)",
				"--color-fill1": "oklch(0.977186 0 0)",
				"--color-fill2": "oklch(0.954238 0 0)",
				"--color-fill3": "oklch(0.938862 0 0)",
				"--color-fill4": "oklch(0.907919 0 0)",

				"--color-fg": "oklch(0.280123 0 0)",
				"--color-fg-secondary": "oklch(0.580873 0 0)",
				"--color-fg-tertiary": "oklch(0.682953 0 0)",
				"--color-fg-disabled": "oklch(0.71612 0 0)",
				"--color-fg-inverse": "oklch(1 0 0)",

				"--color-border": "oklch(0.907919 0 0)",
				"--color-soft": "oklch(0.938862 0 0)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.321 0 0), transparent 88%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.321 0 0), transparent 92%)",

				"--color-elevation-negative": "oklch(0.977 0 0)",
				"--color-elevation-level1": "oklch(1 0 0)",
				"--color-elevation-level2": "oklch(1 0 0)",

				"--color-white-inverse": "oklch(1 0 0)",
				"--color-black-inverse": "oklch(0.145747 0 0)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.418 0 0), transparent 96%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.418 0 0), transparent 92%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.418 0 0), transparent 88%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.418 0 0), transparent 84%)",
			},
			dark: {
				"--color-bg": "oklch(0.145747 0 0)",
				"--color-fill1": "oklch(0.193048 0 0)",
				"--color-fill2": "oklch(0.23759 0 0)",
				"--color-fill3": "oklch(0.280123 0 0)",
				"--color-fill4": "oklch(0.321093 0 0)",

				"--color-fg": "oklch(0.977186 0 0)",
				"--color-fg-secondary": "oklch(0.682953 0 0)",
				"--color-fg-tertiary": "oklch(0.580873 0 0)",
				"--color-fg-disabled": "oklch(0.510278 0 0)",
				"--color-fg-inverse": "oklch(0.23759 0 0)",

				"--color-border": "oklch(0.280123 0 0)",
				"--color-soft": "oklch(0.23759 0 0)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.321 0 0), transparent 84%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.321 0 0), transparent 88%)",

				"--color-elevation-negative": "oklch(0 0 0)",
				"--color-elevation-level1": "oklch(0.193 0 0)",
				"--color-elevation-level2": "oklch(0.28 0 0)",

				"--color-white-inverse": "oklch(0.144 0.003 264.025)",
				"--color-black-inverse": "oklch(1 0 0)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.845 0 0), transparent 90%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.845 0 0), transparent 88%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.845 0 0), transparent 84%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.845 0 0), transparent 80%)",
			},
		},
	},
	{
		value: "mauve",
		name: "Mauve",
		type: "registry:color",
		cssVars: {
			light: {
				"--color-bg": "oklch(1 0 0)",
				"--color-fill1": "oklch(0.976 0.00258 326)",
				"--color-fill2": "oklch(0.953 0.0052 326)",
				"--color-fill3": "oklch(0.937 0.00696 326)",
				"--color-fill4": "oklch(0.905 0.0105 326)",

				"--color-fg": "oklch(0.276 0.0189 326)",
				"--color-fg-secondary": "oklch(0.571 0.0472 326)",
				"--color-fg-tertiary": "oklch(0.674 0.0378 326)",
				"--color-fg-disabled": "oklch(0.708 0.0336 326)",
				"--color-fg-inverse": "oklch(1 0 0)",

				"--color-soft": "oklch(0.937 0.00696 326)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.316 0.0228 326), transparent 88%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.316 0.0228 326), transparent 92%)",
				"--color-border": "oklch(0.905 0.0105 326)",

				"--color-elevation-negative": "oklch(0.976 0.00258 326)",
				"--color-elevation-level1": "oklch(1 0 0)",
				"--color-elevation-level2": "oklch(1 0 0)",

				"--color-white-inverse": "oklch(1 0 0)",
				"--color-black-inverse": "oklch(0.144 0.00561 326)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 96%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 92%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 88%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 84%)",
			},
			dark: {
				"--color-bg": "oklch(0.144 0.00561 326)",
				"--color-fill1": "oklch(0.191 0.0104 326)",
				"--color-fill2": "oklch(0.234 0.0148 326)",
				"--color-fill3": "oklch(0.276 0.0189 326)",
				"--color-fill4": "oklch(0.316 0.0228 326)",

				"--color-fg": "oklch(0.976 0.00258 326)",
				"--color-fg-secondary": "oklch(0.674 0.0378 326)",
				"--color-fg-tertiary": "oklch(0.571 0.0472 326)",
				"--color-fg-disabled": "oklch(0.501 0.0406 326)",
				"--color-fg-inverse": "oklch(0.234 0.0148 326)",

				"--color-soft": "oklch(0.234 0.0148 326)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.316 0.0228 326), transparent 84%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.316 0.0228 326), transparent 88%)",
				"--color-border": "oklch(0.276 0.0189 326)",

				"--color-elevation-negative": "oklch(0 0 0)",
				"--color-elevation-level1": "oklch(0.191 0.0104 326)",
				"--color-elevation-level2": "oklch(0.276 0.0189 326)",

				"--color-white-inverse": "oklch(0.144 0.00561 326)",
				"--color-black-inverse": "oklch(1 0 0)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.819 0.0939 326), transparent 90%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.819 0.0939 326), transparent 88%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.819 0.0939 326), transparent 84%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.819 0.0939 326), transparent 80%)",
			},
		},
	},
	{
		value: "zinc",
		name: "Zinc",
		type: "registry:color",
		cssVars: {
			light: {
				"--color-bg": "oklch(1 0 0)",
				"--color-fill1": "oklch(0.976 0.00209 301)",
				"--color-fill2": "oklch(0.951 0.00421 301)",
				"--color-fill3": "oklch(0.935 0.00563 301)",
				"--color-fill4": "oklch(0.902 0.00853 301)",

				"--color-fg": "oklch(0.27 0.0154 301)",
				"--color-fg-secondary": "oklch(0.555 0.0386 300)",
				"--color-fg-tertiary": "oklch(0.662 0.0308 301)",
				"--color-fg-disabled": "oklch(0.697 0.0273 301)",
				"--color-fg-inverse": "oklch(1 0 0)",

				"--color-soft": "oklch(0.935 0.00563 301)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.308 0.0186 301), transparent 88%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.308 0.0186 301), transparent 92%)",
				"--color-border": "oklch(0.902 0.00853 301)",

				"--color-elevation-negative": "oklch(0.976 0.00258 326)",
				"--color-elevation-level1": "oklch(1 0 0)",
				"--color-elevation-level2": "oklch(1 0 0)",

				"--color-white-inverse": "oklch(1 0 0)",
				"--color-black-inverse": "oklch(0.144 0.00561 326)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 96%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 92%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 88%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.407 0.0634 327), transparent 84%)",
			},
			dark: {
				"--color-bg": "oklch(0.143 0.00456 301)",
				"--color-fill1": "oklch(0.187 0.00844 301)",
				"--color-fill2": "oklch(0.229 0.012 301)",
				"--color-fill3": "oklch(0.27 0.0154 301)",
				"--color-fill4": "oklch(0.308 0.0186 301)",

				"--color-fg": "oklch(0.976 0.00209 301)",
				"--color-fg-secondary": "oklch(0.662 0.0308 301)",
				"--color-fg-tertiary": "oklch(0.555 0.0386 300)",
				"--color-fg-disabled": "oklch(0.488 0.0332 300)",
				"--color-fg-inverse": "oklch(0.229 0.012 301)",

				"--color-soft": "oklch(0.229 0.012 301)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.308 0.0186 301), transparent 88%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.308 0.0186 301), transparent 88%)",
				"--color-border": "oklch(0.27 0.0154 301)",

				"--color-elevation-negative": "oklch(0 0 0)",
				"--color-elevation-level1": "oklch(0.187 0.00844 301)",
				"--color-elevation-level2": "oklch(0.27 0.0154 301)",

				"--color-white-inverse": "oklch(0.143 0.00456 301)",
				"--color-black-inverse": "oklch(1 0 0)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.786 0.0772 300), transparent 90%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.786 0.0772 300), transparent 88%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.786 0.0772 300), transparent 84%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.786 0.0772 300), transparent 80%)",
			},
		},
	},
	{
		value: "olive",
		name: "Olive",
		type: "registry:color",
		cssVars: {
			light: {
				"--color-bg": "oklch(1 0 0)",
				"--color-fill1": "oklch(0.979 0.00202 106)",
				"--color-fill2": "oklch(0.958 0.00406 106)",
				"--color-fill3": "oklch(0.944 0.00543 107)",
				"--color-fill4": "oklch(0.916 0.0082 107)",

				"--color-fg": "oklch(0.294 0.0143 107)",
				"--color-fg-secondary": "oklch(0.615 0.0355 107)",
				"--color-fg-tertiary": "oklch(0.71 0.0288 107)",
				"--color-fg-disabled": "oklch(0.74 0.0257 107)",
				"--color-fg-inverse": "oklch(1 0 0)",

				"--color-soft": "oklch(0.944 0.00543 107)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.338 0.0172 107), transparent 88%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.338 0.0172 107), transparent 92%)",
				"--color-border": "oklch(0.916 0.0082 107)",

				"--color-elevation-negative": "oklch(0.979 0.00202 106)",
				"--color-elevation-level1": "oklch(1 0 0)",
				"--color-elevation-level2": "oklch(1 0 0)",

				"--color-white-inverse": "oklch(1 0 0)",
				"--color-black-inverse": "oklch(0.15 0.00431 107)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.564 0.11 109), transparent 96%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.564 0.11 109), transparent 92%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.564 0.11 109), transparent 88%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.564 0.11 109), transparent 84%)",
			},
			dark: {
				"--color-bg": "oklch(0.15 0.00431 107)",
				"--color-fill1": "oklch(0.201 0.0079 107)",
				"--color-fill2": "oklch(0.248 0.0112 107)",
				"--color-fill3": "oklch(0.294 0.0143 107)",
				"--color-fill4": "oklch(0.338 0.0172 107)",

				"--color-fg": "oklch(0.979 0.00202 106)",
				"--color-fg-secondary": "oklch(0.71 0.0288 107)",
				"--color-fg-tertiary": "oklch(0.615 0.0355 107)",
				"--color-fg-disabled": "oklch(0.54 0.0306 107)",
				"--color-fg-inverse": "oklch(0.248 0.0112 107)",

				"--color-soft": "oklch(0.248 0.0112 107)",
				"--color-alpha":
					"color-mix(in srgb, oklch(0.338 0.0172 107), transparent 84%)",
				"--color-soft-alpha":
					"color-mix(in srgb, oklch(0.338 0.0172 107), transparent 88%)",
				"--color-border": "oklch(0.294 0.0143 107)",

				"--color-elevation-negative": "oklch(0 0 0)",
				"--color-elevation-level1": "oklch(0.201 0.0079 107)",
				"--color-elevation-level2": "oklch(0.294 0.0143 107)",

				"--color-white-inverse": "oklch(0.15 0.00431 107)",
				"--color-black-inverse": "oklch(1 0 0)",

				"--color-fill1-alpha":
					"color-mix(in srgb, oklch(0.935 0.0674 108), transparent 90%)",
				"--color-fill2-alpha":
					"color-mix(in srgb, oklch(0.935 0.0674 108), transparent 88%)",
				"--color-fill3-alpha":
					"color-mix(in srgb, oklch(0.935 0.0674 108), transparent 84%)",
				"--color-fill4-alpha":
					"color-mix(in srgb, oklch(0.935 0.0674 108), transparent 80%)",
			},
		},
	},
] as const

const neutralGray = STANDARD_BASE_COLORS[2]

export const BASE_COLORS = [
	...STANDARD_BASE_COLORS,
	{
		value: "google-neutral",
		name: "Google Neutral",
		type: "registry:color",
		cssVars: {
			light: { ...neutralGray.cssVars.light, "--color-fg": "#1E1F20" },
			dark: { ...neutralGray.cssVars.dark, "--color-bg": "#1E1F20" },
		},
	},
] as const

export type BaseColor = (typeof BASE_COLORS)[number]
export type BaseColorName = BaseColor["name"]
export type BaseColorValue = BaseColor["value"]

export const BASE_COLORS_MAP = Object.fromEntries(
	BASE_COLORS.map((c) => [c.value, c])
) as Record<BaseColorValue, BaseColor>
