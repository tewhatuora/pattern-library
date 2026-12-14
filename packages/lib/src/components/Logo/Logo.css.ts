import { calc } from '@vanilla-extract/css-utils';
import { style, styleVariants } from '@vanilla-extract/css';

import { rem } from '@/src/css/helpers';
import { focusSelectorsStyles } from '@/src/utils/custom';

import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

export const logo = style({
  display: 'inline-block',
  lineHeight: 0,
  borderRadius: calc.divide(vars.borderRadius.topLeft.button, 2),
  selectors: {
    ...focusSelectorsStyles,
  },
});

// Logo widths; the height follows the artwork's proportions. The theme has no tokens for logo sizes.
export const size = styleVariants({
  small: responsiveStyle({ mobile: { width: rem(100) }, tablet: { width: rem(120) } }),
  medium: responsiveStyle({ mobile: { width: rem(120) }, tablet: { width: rem(164) } }),
});

export const svg = style({
  display: 'block',
  width: '100%',
  height: 'auto',
});
