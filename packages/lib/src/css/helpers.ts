import { calc } from '@vanilla-extract/css-utils';

export const rem = (px: number) => `${px / 16}rem`;

/**
 * Top margin that centres an element of `size` on the first line of text with `lineHeight`, so icons
 * beside text stay level with its first line however many lines it wraps to.
 * Pair it with `align-items: flex-start` on the flex container.
 */
export const centreOnFirstLine = (lineHeight: string, size: string) => calc.divide(calc.subtract(lineHeight, size), 2);
