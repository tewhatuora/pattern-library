import { style } from '@vanilla-extract/css';

import { atoms } from '../../css/atoms/atoms';
import { globalTextStyle } from '../../hooks/typography';
import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

// The navy line on the left, as in the design. Same palette navy as the header's utility bar.
export const nav = style([
  atoms({ borderColor: 'coreDarkBlue' }),
  {
    borderLeftWidth: vars.borderWidth.small,
    borderLeftStyle: 'solid',
  },
  responsiveStyle({
    mobile: { paddingLeft: vars.space.small.mobile },
    tablet: { paddingLeft: vars.space.small.tablet },
  }),
]);

export const title = style([
  globalTextStyle({ size: 'small', weight: 'bold' }),
  responsiveStyle({
    mobile: { paddingBottom: vars.space.xsmall.mobile },
    tablet: { paddingBottom: vars.space.xsmall.tablet },
  }),
]);

export const list = style([
  { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' },
  responsiveStyle({
    mobile: { gap: vars.space.small.mobile },
    tablet: { gap: vars.space.small.tablet },
  }),
]);
