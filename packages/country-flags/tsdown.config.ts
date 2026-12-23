import { defineConfig } from "tsdown"

export default defineConfig({
	clean: true,
	deps: {
		neverBundle: ["react", "react/jsx-runtime"],
	},
	dts: true,
	entry: ["src/index.ts", "src/metadata.ts"],
	fixedExtension: false,
	format: ["esm"],
	minify: true,
	outDir: "dist",
	target: "es2021",
	treeshake: true,
})
