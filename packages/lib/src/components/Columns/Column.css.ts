import { styleVariants } from '@vanilla-extract/css';

import { CSSRule, makeStyles } from './helpers';

// Only the span: the start line comes from the `start` class. Setting both here (the `grid-column` shorthand) made the
// result depend on stylesheet order, which differs when a dev server hot-reloads, so centred columns slid left.
const getSizeStyle = (cols: number): CSSRule => ({
  gridColumnEnd: `span ${cols}`,
});

const getStartStyle = (start: number): CSSRule => ({
  gridColumnStart: start === 1 ? 'auto' : start.toString(),
});

export const width = styleVariants(makeStyles(getSizeStyle));
export const start = styleVariants(makeStyles(getStartStyle));
export const center = styleVariants(makeStyles(getStartStyle));
