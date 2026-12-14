import { StyleRule, style } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';
import { RecipeVariants, recipe } from '@vanilla-extract/recipes';

import { responsiveStyle } from '../../css/responsiveStyle';
import { centreOnFirstLine } from '../../css/helpers';

import { atoms } from '../../css/atoms/atoms';

import { vars } from '../../themes/vars.css';

const variant = {
  positive: {
    color: vars.color.semantic.notifications.alert.content.positive,
    backgroundColor: vars.color.semantic.notifications.alert.background.positive,
  },
  informative: {
    color: vars.color.semantic.notifications.alert.content.informative,
    backgroundColor: vars.color.semantic.notifications.alert.background.informative,
  },
  cautionary: {
    color: vars.color.semantic.notifications.alert.content.caution,
    backgroundColor: vars.color.semantic.notifications.alert.background.caution,
  },
  critical: {
    color: vars.color.semantic.notifications.alert.content.critical,
    backgroundColor: vars.color.semantic.notifications.alert.background.critical,
  },
};

export type Variant = keyof typeof variant;

export const variants = recipe({
  base: style([
    atoms({
      display: 'flex',
      alignItems: 'flexStart',
      justifyContent: 'spaceBetween',
      borderRadius: 'standard',
    }),
    responsiveStyle({
      mobile: {
        gap: vars.space.xsmall.mobile,
        paddingTop: vars.space.small.mobile,
        paddingBottom: vars.space.small.mobile,
        paddingLeft: vars.space.small.mobile,
        paddingRight: vars.space.small.mobile,
      },
      tablet: {
        gap: vars.space.small.tablet,
        paddingTop: vars.space.small.tablet,
        paddingBottom: vars.space.small.tablet,
        paddingLeft: vars.space.small.tablet,
        paddingRight: vars.space.small.tablet,
      },
    }),
  ]),
  variants: {
    variant,
  },
  compoundVariants: [],
});

export type Variants = RecipeVariants<typeof variants>;

/** Icon colour per status, from the same tokens Notice uses */
export const iconColour = {
  positive: style({ color: vars.color.semantic.notifications.alert.icons.positive }),
  informative: style({ color: vars.color.semantic.notifications.alert.icons.informative }),
  cautionary: style({ color: vars.color.semantic.notifications.alert.icons.caution }),
  critical: style({ color: vars.color.semantic.notifications.alert.icons.critical }),
} satisfies Record<Variant, string>;

/** Title and message stacked, with a small gap */
export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: calc.divide(vars.space.xsmall.mobile, 2),
});

/** Icons stay level with the first line of the message when it wraps. */
export const icon = style([
  {
    flexShrink: 0,
    selectors: {
      '&&': {
        width: vars.space.small.tablet,
        height: vars.space.small.tablet,
      },
    },
  },
  responsiveStyle({
    mobile: { marginTop: centreOnFirstLine(vars.textSize.medium.mobile.lineHeight, vars.space.small.tablet) },
    tablet: { marginTop: centreOnFirstLine(vars.textSize.medium.tablet.lineHeight, vars.space.small.tablet) },
  }),
]);

export const contentWrapper = style([
  {
    display: 'flex',
    alignItems: 'flex-start',
  },
  responsiveStyle({
    mobile: {
      gap: vars.space.xsmall.mobile,
    },
    desktop: {
      gap: vars.space.xsmall.mobile,
    },
  }),
]);

/**
 * Centres the capitals on the icon, whatever the brand font's ascent and descent.
 * The line box is trimmed to cap height and baseline, then equal padding puts back the height a line would
 * have had, so the Alert keeps its size and the cap centre lands on the box centre the flex layout aligns.
 * Browsers without `text-box` (Firefox at the time of writing) keep the untrimmed line box.
 * Cast because csstype doesn't know `textBox` yet.
 */
export const text = style({
  '@supports': {
    '(text-box: trim-both cap alphabetic)': {
      textBox: 'trim-both cap alphabetic',
      paddingBlock: 'calc((1lh - 1cap) / 2)',
    },
  },
} as StyleRule);

/** Sized by the `functionalIcons` variant, which is smaller on mobile. */
export const closeButton = style([
  {
    color: 'currentColor',
    flexShrink: 0,
  },
  responsiveStyle({
    mobile: { marginTop: centreOnFirstLine(vars.textSize.medium.mobile.lineHeight, vars.space.xsmall.tablet) },
    tablet: { marginTop: centreOnFirstLine(vars.textSize.medium.tablet.lineHeight, vars.space.small.tablet) },
  }),
]);
