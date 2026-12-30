"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { subscribeRAF } from "./raf-scheduler"

export interface FlickeringGridProps {
	squareSize?: number
	gridGap?: number
	flickerChance?: number
	color?: string
	width?: number
	height?: number
	className?: string
	maxOpacity?: number
	shape?: "circle" | "square" | "mixed"
}

interface GridState {
	ctx: CanvasRenderingContext2D
	cols: number
	rows: number
	count: number
	shapes: Uint8Array
	palette: string[]
	step: number
	lastW: number
	lastH: number
}

const PALETTE_STEPS = 16
const FRAME_INTERVAL_S = 0.25
const MAX_UPDATES_PER_TICK = 120

function drawCell(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	size: number,
	isCircle: number,
	fillStyle: string
) {
	ctx.fillStyle = fillStyle
	if (isCircle) {
		ctx.beginPath()
		ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2)
		ctx.fill()
	} else {
		ctx.fillRect(x, y, size, size)
	}
}

export const FlickeringGrid: React.FC<FlickeringGridProps> = ({
	squareSize = 3,
	gridGap = 6,
	flickerChance = 0.3,
	color = "rgb(0,0,0)",
	width,
	height,
	className,
	maxOpacity: maxOpacityProp,
	shape = "square",
}) => {
	const { resolvedTheme } = useTheme()
	const maxOpacity = maxOpacityProp ?? (resolvedTheme === "light" ? 0.1 : 0.2)

	const canvasRef = useRef<HTMLCanvasElement>(null)
	const containerRef = useRef<HTMLDivElement>(null)
	const gridRef = useRef<GridState | null>(null)
	const lastTimeRef = useRef(0)

	const [isInView, setIsInView] = useState(false)
	const [rgbaBase, setRgbaBase] = useState("rgba(107,114,128,")

	/* ---------- SSR-safe color parsing ---------- */
	useEffect(() => {
		const canvas = document.createElement("canvas")
		canvas.width = canvas.height = 1
		const ctx = canvas.getContext("2d")
		if (!ctx) return

		ctx.fillStyle = color
		ctx.fillRect(0, 0, 1, 1)
		const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
		setRgbaBase(`rgba(${r},${g},${b},`)
	}, [color])

	/* ---------- Canvas + initial full draw ---------- */
	const setupGrid = useCallback(() => {
		const canvas = canvasRef.current
		const container = containerRef.current
		if (!canvas || !container) return

		const w = width ?? container.clientWidth
		const h = height ?? container.clientHeight
		if (w === 0 || h === 0) return

		// 1x backing store cuts GPU texture & compositing cost 4x on HiDPI screens for 3px background dots
		canvas.width = w
		canvas.height = h
		canvas.style.width = `${w}px`
		canvas.style.height = `${h}px`

		const ctx = canvas.getContext("2d")
		if (!ctx) return

		const step = squareSize + gridGap
		const cols = Math.floor(w / step)
		const rows = Math.floor(h / step)
		const count = cols * rows

		const shapes = new Uint8Array(count)
		const palette = Array.from({ length: PALETTE_STEPS }, (_, i) => {
			const opacity = ((i + 1) / PALETTE_STEPS) * maxOpacity
			return `${rgbaBase}${opacity.toFixed(3)})`
		})

		ctx.clearRect(0, 0, w, h)

		for (let i = 0; i < cols; i++) {
			const x = i * step
			for (let j = 0; j < rows; j++) {
				const idx = i * rows + j
				const isCircle =
					shape === "mixed"
						? Math.random() < 0.5
							? 1
							: 0
						: shape === "circle"
							? 1
							: 0
				shapes[idx] = isCircle

				const level = (Math.random() * (PALETTE_STEPS + 1)) | 0
				if (level === 0) continue
				drawCell(ctx, x, j * step, squareSize, isCircle, palette[level - 1])
			}
		}

		gridRef.current = {
			ctx,
			cols,
			rows,
			count,
			shapes,
			palette,
			step,
			lastW: w,
			lastH: h,
		}
	}, [squareSize, gridGap, maxOpacity, rgbaBase, shape, width, height])

	/* ---------- Dirty-cell animation (only redraw changed cells) ---------- */
	const animate = useCallback(
		(time: number) => {
			if (!isInView || !gridRef.current) return

			const delta = (time - lastTimeRef.current) / 1000
			if (delta < FRAME_INTERVAL_S) return
			lastTimeRef.current = time

			const { ctx, rows, count, shapes, palette, step } = gridRef.current
			if (count === 0) return

			const updates = Math.min(
				Math.floor(count * flickerChance * Math.min(delta, 0.2)),
				MAX_UPDATES_PER_TICK
			)

			for (let n = 0; n < updates; n++) {
				const idx = (Math.random() * count) | 0
				const col = (idx / rows) | 0
				const row = idx - col * rows
				const x = col * step
				const y = row * step

				ctx.clearRect(x, y, squareSize, squareSize)

				const level = (Math.random() * (PALETTE_STEPS + 1)) | 0
				if (level === 0) continue
				drawCell(ctx, x, y, squareSize, shapes[idx], palette[level - 1])
			}
		},
		[isInView, flickerChance, squareSize]
	)

	useEffect(() => {
		setupGrid()

		const resizeObserver = new ResizeObserver(() => {
			const container = containerRef.current
			if (!container) return
			const w = width ?? container.clientWidth
			const h = height ?? container.clientHeight
			if (gridRef.current?.lastW === w && gridRef.current?.lastH === h) return
			setupGrid()
		})

		if (containerRef.current) {
			resizeObserver.observe(containerRef.current)
		}

		const intersectionObserver = new IntersectionObserver(([entry]) => {
			setIsInView(entry.isIntersecting)
		})

		if (canvasRef.current) {
			intersectionObserver.observe(canvasRef.current)
		}

		return () => {
			resizeObserver.disconnect()
			intersectionObserver.disconnect()
		}
	}, [setupGrid, width, height])

	useEffect(() => {
		if (!isInView) return
		if (
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return
		}
		return subscribeRAF(animate)
	}, [isInView, animate])

	return (
		<div
			ref={containerRef}
			className={cn("h-full w-full [contain:strict]", className)}>
			<canvas ref={canvasRef} className="pointer-events-none" />
		</div>
	)
}
