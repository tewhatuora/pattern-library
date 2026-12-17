import { style, styleVariants } from '@vanilla-extract/css';

import { globalTextStyle } from '../../hooks/typography';
import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

// One column on small screens; `columns` takes effect from tablet up
const grid = style([
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
  },
  responsiveStyle({
    mobile: { columnGap: vars.space.medium.mobile },
    tablet: { columnGap: vars.space.medium.tablet },
  }),
]);

export const columns = styleVariants({
  1: [grid],
  2: [grid, responsiveStyle({ tablet: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } })],
});

// A light line under each pair, as in the design
export const item = style([
  {
    borderBottomWidth: vars.borderWidth.small,
    borderBottomStyle: 'solid',
    borderBottomColor: vars.color.semantic.structure.divider.dark,
    minWidth: 0,
  },
  responsiveStyle({
    mobile: { paddingTop: vars.space.xsmall.mobile, paddingBottom: vars.space.xsmall.mobile },
    tablet: { paddingTop: vars.space.xsmall.tablet, paddingBottom: vars.space.xsmall.tablet },
  }),
]);

export const label = style([globalTextStyle({ size: 'small', weight: 'bold' })]);

// Long values such as email addresses break rather than widening the column
export const value = style([globalTextStyle({ size: 'small' }), { overflowWrap: 'anywhere' }]);
