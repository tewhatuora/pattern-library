import { style, styleVariants } from '@vanilla-extract/css';

import { calc } from '@vanilla-extract/css-utils';

import { responsiveStyle } from '../../css/responsiveStyle';
import { atoms } from '../../css/atoms/atoms';
import { vars } from '../../themes/vars.css';

export const utility = style([
  atoms({
    reset: 'ul',
    display: 'flex',
  }),
  responsiveStyle({
    // Same spacing as the Stack in Navigation.Root around the links
    mobile: {
      flexDirection: 'column',
      gap: vars.space.medium.mobile,
    },
    tablet: {
      gap: vars.space.medium.tablet,
    },
    desktop: {
      flexDirection: 'row',
      gap: vars.space.small.tablet,
    },
  }),
]);

const utilityLinkBase = style([
  {
    backgroundColor: vars.color.semantic.button.primary.background.normal,
    borderRadius: vars.borderRadiusAll.button,
    color: vars.color.semantic.button.primary.content.normal,
  },
  atoms({
    display: 'flex',
    flexDirection: 'row',
  }),
  responsiveStyle({
    mobile: {
      gap: vars.space.small.mobile,
      padding: '0.8rem 2rem',
    },
    desktop: {
      gap: calc.divide(vars.space.xsmall.tablet, 4),
      paddingTop: vars.space.xsmall.tablet,
      paddingBottom: vars.space.xsmall.tablet,
      paddingLeft: vars.space.small.tablet,
      paddingRight: vars.space.small.tablet,
    },
  }),
]);

export const utilityLink = styleVariants({
  // Styled as buttons, so they take the buttons' hover colours rather than the navigation link's, whose dark hover
  // text was unreadable on the dark background
  light: [
    utilityLinkBase,
    {
      transitionProperty: 'color, background-color',
      selectors: {
        '&:hover': {
          backgroundColor: vars.color.semantic.button.primary.background.hover,
          color: vars.color.semantic.button.primary.content.hover,
          textDecoration: 'none',
        },
      },
    },
  ],
  dark: [
    utilityLinkBase,
    {
      backgroundColor: vars.color.semantic.button.secondary.background.normal,
      color: vars.color.semantic.button.secondary.content.normal,
      transitionProperty: 'color, background-color',
      selectors: {
        '&:hover': {
          backgroundColor: vars.color.semantic.button.secondary.background.hover,
          color: vars.color.semantic.button.secondary.content.hover,
          textDecoration: 'none',
        },
      },
    },
  ],
});
