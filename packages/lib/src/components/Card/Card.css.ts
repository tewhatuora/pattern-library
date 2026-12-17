import { style, styleVariants } from '@vanilla-extract/css';

import { atoms } from '../../css/atoms/atoms';
import { vars } from '../../themes/vars.css';
import { responsiveStyle } from '../../css/responsiveStyle';

export const card = style([
  atoms({
    borderRadius: 'standard',
  }),
  {
    boxShadow: vars.shadow.primary,
    color: vars.color.semantic.text.copy.dark,
    backgroundColor: vars.color.semantic.card.background,
  },
  responsiveStyle({
    mobile: {
      padding: vars.space.small.mobile,
    },
    tablet: {
      padding: vars.space.medium.tablet,
    },
  }),
]);

export const variants = styleVariants({
  noShadow: [card, { boxShadow: 'none' }],
  // The design has no border; the `border` prop opts in, with its colour set inline or from the card border token
  bordered: [
    card,
    { borderWidth: vars.borderWidth.small, borderStyle: 'solid', borderColor: vars.color.semantic.card.border },
  ],
  // Highlighted card, e.g. the first stat tile on a dashboard. Text inside inherits the light colour.
  dark: [
    card,
    { backgroundColor: vars.color.semantic.card.backgroundDark, color: vars.color.semantic.text.copy.light },
  ],
});
