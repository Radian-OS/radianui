import fs from "fs-extra"
import path from "path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { CLIRunner } from "../utils/cliRunner"
import {
  type RegistryServerHandle,
  startRegistryServer,
} from "../utils/registryServer"
import { cleanup, copyFixture } from "../utils/tempProject"

const cli = new CLIRunner()

const STUB_GLOBAL_CSS = `@import "tailwindcss";\n\n@theme {\n  --color-primary: oklch(0 0 0);\n}\n\n.dark {\n  --color-primary: oklch(1 0 0);\n}\n`

const blueTheme = {
  name: "blue",
  label: "Blue",
  cssVariables: {
    light: { primary: "oklch(0.5 0.1 250)" },
    dark: { primary: "oklch(0.8 0.1 250)" },
  },
}

const interFont = {
  name: "inter",
  label: "Inter",
  importURL:
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap",
  cssVariables: {
    "heading-font": "Inter",
    "body-font": "Inter",
  },
}

const buttonComponent = {
  name: "button",
  type: "ui" as const,
  files: [
    {
      name: "button.tsx",
      type: "ui" as const,
      content: `export function Button() {\n  return null;\n}\n`,
    },
  ],
}

const badgeComponent = {
  name: "badge",
  type: "ui" as const,
  files: [
    {
      name: "badge.tsx",
      type: "ui" as const,
      content: `export function Badge() {\n  return null;\n}\n`,
    },
  ],
}

describe("e2e | init happy path (existing project)", () => {
  let projectDir: string
  let server: RegistryServerHandle

  beforeEach(async () => {
    server = await startRegistryServer({
      components: [buttonComponent, badgeComponent],
      themes: { blue: blueTheme },
      fonts: { inter: interFont },
      globalCss: STUB_GLOBAL_CSS,
      utilityCss: "/* utility css */",
    })
  })

  afterEach(async () => {
    await server.close()
    if (projectDir) await cleanup(projectDir)
  })

  it("creates components.json and seeds the default components against a stubbed registry", async () => {
    projectDir = await copyFixture("next-app-src")

    const { exitCode, combined } = await cli.run(
      ["init", "--color=blue", "--font=inter", "-s"],
      {
        cwd: projectDir,
        env: {
          RADIANUI_WEBSITE_URL: server.url,
          RADIANUI_BLOCKS_URL: server.url,
          RADIANUI_GLOBAL_CSS_URL: `${server.url}/css/globals.css`,
          RADIANUI_UTILITY_CSS_URL: `${server.url}/css/utility.css`,
          RADIANUI_SKIP_INSTALL: "1",
        },
      }
    )

    expect(exitCode, combined).toBe(0)

    const componentsJson = await fs.readJSON(
      path.join(projectDir, "components.json")
    )
    expect(componentsJson.hasSrcDir).toBe(true)
    expect(componentsJson.aliases?.ui).toBeDefined()

    const buttonPath = path.join(
      projectDir,
      "src",
      "components",
      "ui",
      "button.tsx"
    )
    expect(await fs.pathExists(buttonPath)).toBe(true)

    const cssPath = path.join(projectDir, "src", "app", "globals.css")
    expect(await fs.pathExists(cssPath)).toBe(true)
    const cssContent = await fs.readFile(cssPath, "utf8")
    expect(cssContent).toContain("tailwindcss")
  })

  it("re-initializes an existing src/ project with a preset whose useSrcDir differs", async () => {
    await server.close()
    server = await startRegistryServer({
      components: [buttonComponent, badgeComponent],
      presets: {
        "material-nosrc": {
          name: "material-app",
          cssVars: {
            light: { "--color-primary": "oklch(0.578 0.209 263.3)" },
            dark: { "--color-primary": "oklch(0.68 0.19 263.3)" },
            theme: { "--radius-base": "12px" },
          },
          css: {
            "@import 'tailwindcss'": {},
            "@import './utility.css'": {},
          },
          dependencies: ["radix-ui"],
          registryDependencies: [],
          config: {
            iconLibrary: "phosphor",
            template: "next",
            useSrcDir: false,
            style: "material",
            defaultTheme: "light",
          },
        },
      },
      globalCss: STUB_GLOBAL_CSS,
      utilityCss: "/* utility css */",
    })

    projectDir = await copyFixture("next-app-src")
    await fs.writeJSON(path.join(projectDir, "components.json"), {
      $schema: "https://radianui.com/schema.json",
      style: "default",
      iconLibrary: "lucide",
      hasSrcDir: true,
      aliases: {
        components: "@/components",
        utils: "@/lib/utils",
        ui: "@/components/ui",
      },
    })
    const cssPath = path.join(projectDir, "src", "app", "globals.css")
    await fs.writeFile(cssPath, STUB_GLOBAL_CSS, "utf8")
    const tpPath = path.join(
      projectDir,
      "src",
      "components",
      "theme-provider.tsx"
    )
    await fs.ensureFile(tpPath)
    await fs.writeFile(
      tpPath,
      `<NextThemesProvider defaultTheme="dark" enableSystem />`,
      "utf8"
    )

    const { exitCode, combined } = await cli.run(
      ["init", "--preset", "material-nosrc", "-s"],
      {
        cwd: projectDir,
        env: {
          RADIANUI_WEBSITE_URL: server.url,
          RADIANUI_BLOCKS_URL: server.url,
          RADIANUI_SKIP_INSTALL: "1",
        },
      }
    )

    expect(exitCode, combined).toBe(0)

    const compJson = await fs.readJSON(path.join(projectDir, "components.json"))
    expect(compJson.style).toBe("material")
    expect(compJson.iconLibrary).toBe("phosphor")
    expect(compJson.presetId).toBe("material-nosrc")
    expect(compJson.hasSrcDir).toBe(true)

    const updatedCss = await fs.readFile(cssPath, "utf8")
    expect(updatedCss).not.toContain("--color---color-")
    expect(updatedCss).toContain("--color-primary: oklch(0.578 0.209 263.3);")

    const updatedTp = await fs.readFile(tpPath, "utf8")
    expect(updatedTp).toContain('defaultTheme="light"')
  })
})
