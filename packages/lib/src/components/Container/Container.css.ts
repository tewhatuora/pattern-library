import { createVar, style, styleVariants } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';

import { responsiveStyle } from '../../css/responsiveStyle';
import { CONTENT_MAX_WIDTH, mobileContainer, tabletContainer } from '../../css/grid';
import { vars } from '../../themes/vars.css';

export const container = style([
  responsiveStyle({
    mobile: mobileContainer,
    tablet: tabletContainer,
  }),
]);

// Side space for the max-width options. Smaller than the default 120px from tablet up, so content can use more of
// common staff screens (1280 to 1536px wide) before it stops growing.
const gutterVar = createVar();

const bounded = style([
  {
    boxSizing: 'border-box',
    width: '100%',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingLeft: gutterVar,
    paddingRight: gutterVar,
  },
  responsiveStyle({
    mobile: { vars: { [gutterVar]: vars.space.xsmall.mobile } },
    tablet: { vars: { [gutterVar]: vars.space.large.tablet } },
  }),
]);

// The max width includes the gutters, so the content itself stops at CONTENT_MAX_WIDTH
export const contentWidth = styleVariants({
  wide: [bounded, { maxWidth: calc.add(CONTENT_MAX_WIDTH.wide, calc.multiply(gutterVar, 2)) }],
  narrow: [bounded, { maxWidth: calc.add(CONTENT_MAX_WIDTH.narrow, calc.multiply(gutterVar, 2)) }],
});
