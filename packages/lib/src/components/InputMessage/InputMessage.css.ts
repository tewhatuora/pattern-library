import { style } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';

import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';
import { centreOnFirstLine } from '../../css/helpers';

const messageSpace = {
  mobile: calc.divide(vars.space.xsmall.mobile, 2),
  tablet: calc.divide(vars.space.xsmall.tablet, 2),
};

export const message = style([
  {
    display: 'flex',
    flexDirection: 'column',
  },
  responsiveStyle({
    mobile: { marginTop: messageSpace.mobile, gap: messageSpace.mobile },
    tablet: { marginTop: messageSpace.tablet, gap: messageSpace.tablet },
  }),
]);

export const helperText = style({
  color: vars.color.semantic.text.copy.dark,
});

export const errorMessage = style({
  display: 'flex',
  alignItems: 'flex-start',
});

/** Stays level with the first line of the message when it wraps. Sized by the `functionalIcons` variant. */
export const errorMessageIcon = style(
  responsiveStyle({
    mobile: {
      marginRight: calc.divide(vars.space.xsmall.mobile, 2),
      marginTop: centreOnFirstLine(vars.textSize.xsmall.mobile.lineHeight, vars.space.xsmall.tablet),
    },
    tablet: {
      marginRight: calc.divide(vars.space.xsmall.tablet, 2),
      marginTop: centreOnFirstLine(vars.textSize.xsmall.tablet.lineHeight, vars.space.small.tablet),
    },
  }),
);
