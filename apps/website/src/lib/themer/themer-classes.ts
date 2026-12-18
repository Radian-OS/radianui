// Static lookup maps so Tailwind v4's scanner emits every arbitrary utility
// used by live themer component wrappers.

export const RADIUS_CLASSES: Record<number, string> = {
	0: "rounded-none",
	2: "rounded-[2px]",
	4: "rounded-[4px]",
	6: "rounded-[6px]",
	8: "rounded-[8px]",
	10: "rounded-[10px]",
	12: "rounded-[12px]",
	14: "rounded-[14px]",
	16: "rounded-[16px]",
	20: "rounded-[20px]",
	24: "rounded-[24px]",
	999: "rounded-full",
}

export const ROUNDED_LR_CLASSES: Record<number, string> = {
	0: "first:rounded-l-none last:rounded-r-none",
	2: "first:rounded-l-[2px] last:rounded-r-[2px]",
	4: "first:rounded-l-[4px] last:rounded-r-[4px]",
	6: "first:rounded-l-[6px] last:rounded-r-[6px]",
	8: "first:rounded-l-[8px] last:rounded-r-[8px]",
	10: "first:rounded-l-[10px] last:rounded-r-[10px]",
	12: "first:rounded-l-[12px] last:rounded-r-[12px]",
	16: "first:rounded-l-[16px] last:rounded-r-[16px]",
	999: "first:rounded-l-full last:rounded-r-full",
}

export const ROUNDED_TB_CLASSES: Record<number, string> = {
	0: "first:rounded-t-none last:rounded-b-none",
	2: "first:rounded-t-[2px] last:rounded-b-[2px]",
	4: "first:rounded-t-[4px] last:rounded-b-[4px]",
	6: "first:rounded-t-[6px] last:rounded-b-[6px]",
	8: "first:rounded-t-[8px] last:rounded-b-[8px]",
	10: "first:rounded-t-[10px] last:rounded-b-[10px]",
	12: "first:rounded-t-[12px] last:rounded-b-[12px]",
	16: "first:rounded-t-[16px] last:rounded-b-[16px]",
	999: "first:rounded-t-full last:rounded-b-full",
}

export const PADDING_CLASSES: Record<number, string> = {
	4: "p-[4px]",
	6: "p-[6px]",
	8: "p-[8px]",
	10: "p-[10px]",
	12: "p-[12px]",
	14: "p-[14px]",
	16: "p-[16px]",
	18: "p-[18px]",
	20: "p-[20px]",
	24: "p-[24px]",
	28: "p-[28px]",
	32: "p-[32px]",
}

export const PX_CLASSES: Record<number, string> = {
	2: "px-[2px]",
	4: "px-[4px]",
	6: "px-[6px]",
	8: "px-[8px]",
	10: "px-[10px]",
	12: "px-[12px]",
	14: "px-[14px]",
	16: "px-[16px]",
	18: "px-[18px]",
	20: "px-[20px]",
	22: "px-[22px]",
	24: "px-[24px]",
	28: "px-[28px]",
	32: "px-[32px]",
}

export const PY_CLASSES: Record<number, string> = {
	4: "py-[4px]",
	6: "py-[6px]",
	8: "py-[8px]",
	10: "py-[10px]",
	12: "py-[12px]",
	14: "py-[14px]",
	16: "py-[16px]",
	18: "py-[18px]",
	24: "py-[24px]",
	28: "py-[28px]",
	32: "py-[32px]",
}

export const PB_CLASSES: Record<number, string> = {
	6: "pb-[6px]",
	8: "pb-[8px]",
	10: "pb-[10px]",
	14: "pb-[14px]",
	18: "pb-[18px]",
}

export const CARD_HEADER_PADDING_CLASSES: Record<number, string> = {
	12: "px-[12px] [.border-b]:pb-[12px]",
	16: "px-[16px] [.border-b]:pb-[16px]",
	24: "px-[24px] [.border-b]:pb-[24px]",
	28: "px-[28px] [.border-b]:pb-[28px]",
	32: "px-[32px] [.border-b]:pb-[32px]",
}

export const CARD_FOOTER_PADDING_CLASSES: Record<number, string> = {
	12: "px-[12px] [.border-t]:pt-[12px]",
	16: "px-[16px] [.border-t]:pt-[16px]",
	24: "px-[24px] [.border-t]:pt-[24px]",
	28: "px-[28px] [.border-t]:pt-[28px]",
	32: "px-[32px] [.border-t]:pt-[32px]",
}

export function getRadiusClass(radius?: number) {
	if (radius === undefined) return undefined
	if (radius >= 999) return RADIUS_CLASSES[999]
	return RADIUS_CLASSES[radius]
}

export function getPaddingClass(padding?: number) {
	return padding !== undefined ? PADDING_CLASSES[padding] : undefined
}

export function getPxClass(padding?: number) {
	return padding !== undefined ? PX_CLASSES[padding] : undefined
}

export function getPyClass(padding?: number) {
	return padding !== undefined ? PY_CLASSES[padding] : undefined
}

export function getPbClass(padding?: number) {
	return padding !== undefined ? PB_CLASSES[padding] : undefined
}
