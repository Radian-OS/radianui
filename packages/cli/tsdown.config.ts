import { defineConfig } from "tsdown"

export default defineConfig({
	clean: true,
	dts: true,
	entry: ["src/index.ts"],
	fixedExtension: false,
	format: ["esm"],
	sourcemap: true,
	minify: true,
	target: "esnext",
	outDir: "dist",
})
