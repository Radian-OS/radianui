import assert from "node:assert/strict"
import { test } from "node:test"
import { NextRequest } from "next/server"
import { GET } from "./route"

test("exports defaultTheme, style, and utility.css import from URL params", async () => {
	const response = await GET(
		new NextRequest(
			"https://example.com/init?defaultTheme=dark&style=material&iconLibrary=phosphor"
		)
	)
	assert.equal(response.status, 200)
	const { config, css } = await response.json()
	assert.equal(config.defaultTheme, "dark")
	assert.equal(config.style, "material")
	assert.equal(config.iconLibrary, "phosphor")
	assert.ok("@import './utility.css'" in css)
})

test("accepts legacy theme param as defaultTheme fallback", async () => {
	const response = await GET(
		new NextRequest("https://example.com/init?theme=light")
	)
	assert.equal(response.status, 200)
	const { config } = await response.json()
	assert.equal(config.defaultTheme, "light")
})

test("rejects invalid defaultTheme and style values", async () => {
	for (const name of ["defaultTheme", "style", "iconLibrary"]) {
		const response = await GET(
			new NextRequest(`https://example.com/init?${name}=invalid`)
		)
		assert.equal(response.status, 400)
		const { issues } = await response.json()
		assert.ok(issues.some((issue: { path: string }) => issue.path === name))
	}
})

test("exports extra color schemes together with baseColor", async () => {
	const query = new URLSearchParams({
		extraColorSchemes: JSON.stringify(["orange", "#FF0000"]),
		baseColor: "warm-gray",
	})
	const response = await GET(
		new NextRequest(`https://example.com/init?${query}`)
	)
	assert.equal(response.status, 200)
	const { cssVars } = await response.json()
	assert.ok(cssVars.light["--color-orange"])
	assert.ok(cssVars.dark["--color-orange"])
	assert.ok(cssVars.light["--color-red"])
	assert.ok(cssVars.dark["--color-red"])
})

test("rejects malformed or incorrectly shaped color-scheme parameters", async () => {
	for (const value of ["invalid JSON", '"orange"', "[42]"]) {
		const query = new URLSearchParams({ extraColorSchemes: value })
		const response = await GET(
			new NextRequest(`https://example.com/init?${query}`)
		)
		assert.equal(response.status, 400)
	}
})
