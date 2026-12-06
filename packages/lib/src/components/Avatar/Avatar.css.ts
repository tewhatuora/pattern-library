import { StyleRule, style, styleVariants } from '@vanilla-extract/css';

import { rem } from '@/src/css/helpers';

import { vars } from '../../themes/vars.css';

export const styledAvatar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  textTransform: 'capitalize',
  borderRadius: '50%',
  transition: 'background-color .3s ease-out',
  backgroundColor: vars.color.semantic.controls.background.active,
  color: vars.color.semantic.controls.content.light,
  lineHeight: 0, // Helps with centring
});

export const avatarSize = styleVariants({
  small: {
    width: rem(40),
    height: rem(40),
    minWidth: rem(40),
    minHeight: rem(40),
  },
  large: {
    width: rem(56),
    height: rem(56),
    minWidth: rem(56),
    minHeight: rem(56),
  },
});

/**
 * Trims the line box to cap height and baseline so the flex centring centres the capital itself,
 * whatever the brand font's ascent and descent.
 * Browsers without `text-box` (Firefox at the time of writing) keep the untrimmed line box.
 * Cast because csstype doesn't know `textBox` yet.
 */
const trimToCap = {
  '@supports': {
    '(text-box: trim-both cap alphabetic)': {
      textBox: 'trim-both cap alphabetic',
    },
  },
} as StyleRule;

export const initial = styleVariants({
  small: [trimToCap, { fontSize: vars.textSize.medium.mobile.fontSize }],
  large: [trimToCap, { fontSize: vars.textSize.large.tablet.fontSize }],
});
