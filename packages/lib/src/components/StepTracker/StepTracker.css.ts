import { style, styleVariants } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';

import { rem } from '@/src/css/helpers';

import { globalTextStyle } from '../../hooks/typography';
import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

// Marker circle size from the design. A size, not spacing, so it doesn't shrink with the spacing tokens.
const MARKER = rem(32);
const HALF_MARKER = calc.divide(MARKER, 2);

const reached = vars.color.semantic.controls.background.active;
const notReached = vars.color.semantic.structure.divider.dark;

const rootBase = style({
  counterReset: 'step',
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const root = styleVariants({
  horizontal: [rootBase, { display: 'flex', alignItems: 'flex-start' }],
  vertical: [rootBase, { display: 'flex', flexDirection: 'column' }],
});

const stepBase = style({
  position: 'relative',
  counterIncrement: 'step',
  minWidth: 0,
  // The line to the next step. Hidden on the last step.
  '::after': {
    content: '',
    position: 'absolute',
    backgroundColor: notReached,
  },
  selectors: {
    '&:last-child::after': { display: 'none' },
    // The line after a completed step is in the reached colour
    '&[data-status="complete"]::after': { backgroundColor: reached },
  },
});

export const step = styleVariants({
  // Steps share the width; the marker sits above a centred label, and the line joins marker centres
  horizontal: [
    stepBase,
    {
      flex: '1 1 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      '::after': {
        top: calc.subtract(HALF_MARKER, calc.divide(vars.borderWidth.small, 2)),
        left: calc.add('50%', HALF_MARKER, vars.space.xsmall.mobile),
        right: calc.add('-50%', HALF_MARKER, vars.space.xsmall.mobile),
        height: vars.borderWidth.small,
      },
    },
  ],
  // The marker sits beside the text; the line runs down from the marker to the next one
  vertical: [
    stepBase,
    {
      display: 'flex',
      alignItems: 'flex-start',
      '::after': {
        top: MARKER,
        bottom: 0,
        left: calc.subtract(HALF_MARKER, calc.divide(vars.borderWidth.medium, 2)),
        width: vars.borderWidth.medium,
      },
    },
    responsiveStyle({
      mobile: { gap: vars.space.xsmall.mobile },
      tablet: { gap: vars.space.xsmall.tablet },
    }),
  ],
});

// Steps not yet reached: white with a grey border and a dark number. Current: filled with a light number.
// Complete: filled with a tick instead of the number.
export const marker = style([
  globalTextStyle({ size: 'small', weight: 'bold' }),
  {
    position: 'relative',
    zIndex: 1,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: MARKER,
    height: MARKER,
    borderRadius: '50%',
    borderWidth: vars.borderWidth.small,
    borderStyle: 'solid',
    borderColor: notReached,
    backgroundColor: vars.color.semantic.card.background,
    '::before': { content: 'counter(step)' },
    selectors: {
      '[data-status="current"] > &, [data-status="complete"] > &': {
        borderColor: reached,
        backgroundColor: reached,
        color: vars.color.semantic.controls.content.light,
      },
      '[data-status="complete"] > &::before': { content: 'none' },
    },
  },
]);

export const text = styleVariants({
  horizontal: [
    responsiveStyle({
      mobile: { paddingTop: vars.space.xsmall.mobile },
      tablet: { paddingTop: vars.space.xsmall.tablet },
    }),
  ],
  // Lines the first line of text up with the middle of the marker, and leaves room before the next step
  vertical: [
    { paddingTop: rem(4) },
    responsiveStyle({
      mobile: { paddingBottom: vars.space.small.mobile },
      tablet: { paddingBottom: vars.space.small.tablet },
    }),
  ],
});

export const label = styleVariants({
  horizontal: [globalTextStyle({ size: 'small' })],
  vertical: [globalTextStyle({ size: 'medium' })],
});

export const description = style([globalTextStyle({ size: 'small' })]);
