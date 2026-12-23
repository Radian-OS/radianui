import fs from "fs-extra"
import os from "os"
import path from "path"
import { afterEach, describe, expect, it } from "vitest"
import type { Preset } from "@/registry/schema"
import { updateCssWithPreset } from "@/utils/updaters/updateCssWithPreset"
import { updateDefaultTheme } from "@/utils/updaters/updateDefaultTheme"

const tmpDirs: string[] = []

async function makeTempDir() {
	const dir = await fs.mkdtemp(path.join(os.tmpdir(), "radianui-updater-test-"))
	tmpDirs.push(dir)
	return dir
}

afterEach(async () => {
	while (tmpDirs.length) {
		await fs.remove(tmpDirs.pop()!)
	}
})

describe("integration > updateCssWithPreset", () => {
	it("updates existing --color-* vars in place without double-prefixing", async () => {
		const dir = await makeTempDir()
		const cssPath = path.join(dir, "globals.css")
		await fs.writeFile(
			cssPath,
			`@import "tailwindcss";

@theme {
  --color-primary: oklch(0.5 0.1 250);
  --color-bg: oklch(1 0 0);
  --radius-base: 8px;
}

.dark {
  --color-primary: oklch(0.8 0.1 250);
}
`,
			"utf8"
		)

		const preset: Preset = {
			id: "google",
			name: "google-app",
			cssVars: {
				light: {
					"--color-primary": "oklch(0.578 0.209 263.3)",
					"--color-bg": "#ffffff",
					"extra-accent": "oklch(0.7 0.15 40)",
				},
				dark: {
					"--color-primary": "oklch(0.68 0.19 263.3)",
				},
				theme: {
					"--radius-base": "12px",
				},
			},
			css: {
				"@import url('https://fonts.googleapis.com/css2?family=Manrope&display=swap')":
					{},
			},
			dependencies: [],
			registryDependencies: [],
			config: {
				iconLibrary: "phosphor",
				template: "next",
				useSrcDir: true,
				style: "material",
				defaultTheme: "light",
			},
		}

		await updateCssWithPreset(cssPath, preset)
		const updated = await fs.readFile(cssPath, "utf8")

		expect(updated).not.toContain("--color---color-")
		expect(updated).toContain("--color-primary: oklch(0.578 0.209 263.3);")
		expect(updated).toContain("--color-extra-accent: oklch(0.7 0.15 40);")
		expect(updated).toContain("--radius-base: 12px;")
		expect(updated).toMatch(
			/\.dark\s*\{[\s\S]*--color-primary:\s*oklch\(0\.68 0\.19 263\.3\);/
		)
		expect(updated).toContain("fonts.googleapis.com/css2?family=Manrope")
	})
})

describe("integration > updateDefaultTheme", () => {
	it("transitions between system, dark, light, and back to system", async () => {
		const dir = await makeTempDir()
		const nextTp = path.join(dir, "src/components/theme-provider.tsx")
		await fs.ensureFile(nextTp)
		await fs.writeFile(
			nextTp,
			`<NextThemesProvider defaultTheme="system" enableSystem />`,
			"utf8"
		)

		await updateDefaultTheme(dir, true, "dark")
		expect(await fs.readFile(nextTp, "utf8")).toContain('defaultTheme="dark"')

		await updateDefaultTheme(dir, true, "light")
		expect(await fs.readFile(nextTp, "utf8")).toContain('defaultTheme="light"')

		await updateDefaultTheme(dir, true, "system")
		expect(await fs.readFile(nextTp, "utf8")).toContain('defaultTheme="system"')
	})
})
