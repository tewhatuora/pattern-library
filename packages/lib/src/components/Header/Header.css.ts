import { style, styleVariants } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';

import { rem } from '@/src/css/helpers';

import { focusSelectorsStyles, getFocusSelectors } from '@/src/utils/custom';

import { vars } from '../../themes/vars.css';
import { responsiveStyle } from '../../css/responsiveStyle';
import { atoms } from '../../css/atoms/atoms';
import { BUTTON_HEIGHT_MOBILE, BUTTON_HEIGHT_TABLET } from '../Button/Button.css';

const HEADER_HEIGHT_MOBILE = calc.add(BUTTON_HEIGHT_MOBILE, rem(16));
const HEADER_HEIGHT_TABLET = calc.add(BUTTON_HEIGHT_TABLET, rem(16));

export const wrapper = style({
  position: 'relative',
  width: '100%',
});

export const base = style([
  atoms({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'spaceBetween',
  }),
  {
    columnGap: vars.space.xsmall.tablet,
  },
  responsiveStyle({
    mobile: {
      height: HEADER_HEIGHT_MOBILE,
      padding: vars.space.small.mobile,
    },
    tablet: {
      height: HEADER_HEIGHT_TABLET,
      padding: vars.space.small.tablet,
    },
  }),
]);

export const header = styleVariants({
  dark: [
    base,
    {
      // dark header uses gradient
      background: vars.gradient.semantic.structure.background.headerDark,
      color: vars.color.semantic.text.copy.light,
    },
  ],
  light: [
    base,
    {
      backgroundColor: vars.color.semantic.structure.background.headerLight,
      color: vars.color.semantic.text.copy.dark,
    },
  ],
});

export const logo = style([
  {
    display: 'block',
    borderRadius: calc.divide(vars.borderRadius.topLeft.button, 2),

    selectors: {
      ...focusSelectorsStyles,
    },
  },
  responsiveStyle({
    mobile: {
      width: rem(100),
    },
    tablet: {
      width: rem(164),
    },
  }),
]);

export const searchForm = style([
  atoms({
    display: 'flex',
    alignItems: 'center',
  }),
]);

export const mobileMenuButton = style([
  atoms({
    alignItems: 'center',
  }),
  {
    gap: vars.space.xsmall.mobile,
    selectors: {
      ...getFocusSelectors(vars.color.semantic.menu.highlight.focus),
    },
  },
  responsiveStyle({
    mobile: {
      marginRight: 0,
    },
    tablet: {
      marginRight: vars.space.medium.tablet,
    },
  }),
]);

export const menuButtonIcon = styleVariants({
  light: [
    {
      width: '1rem',
      height: '1rem',
    },
  ],
  dark: [
    {
      width: '1.5rem',
      height: '1.5rem',
    },
  ],
});

export const menuButtonVariant = styleVariants({
  light: [
    {
      padding: '1.2rem',
      borderRadius: '27px',
      backgroundColor: vars.color.semantic.button.primary.background.normal,
      color: vars.color.semantic.icons.light,
      selectors: {
        // Same hover as a primary button: the hover icon colour is dark, so the background must lighten with it
        '&:hover': {
          backgroundColor: vars.color.semantic.button.primary.background.hover,
          color: vars.color.semantic.button.primary.content.hover,
        },
      },
    },
  ],
  dark: [
    {
      selectors: {
        '&:hover': {
          color: vars.color.semantic.button.primary.content.hover,
        },
      },
    },
  ],
});

export const mobileMenuButtonText = style({
  width: rem(50),
});

export const headerLeftMargin = style(
  responsiveStyle({
    mobile: {
      marginLeft: 0,
    },
    tablet: {
      marginLeft: vars.space.medium.tablet,
    },
  }),
);
export const headerRightMargin = style(
  responsiveStyle({
    mobile: {
      marginRight: vars.space.small.mobile,
    },
    tablet: {
      marginRight: vars.space.medium.tablet,
    },
  }),
);

/* -------------------------------------------------------------------------------------------------
 * Workforce header parts: utility bar, app name, in-bar navigation, account details
 * -----------------------------------------------------------------------------------------------*/

// Main bar with its content kept to a Container content width: the bar stays full width, the content doesn't
export const mainBounded = style({
  paddingLeft: 0,
  paddingRight: 0,
});

export const mainInner = style([
  atoms({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'spaceBetween',
  }),
  {
    columnGap: vars.space.small.mobile,
    height: '100%',
  },
]);

// Thin bar above the main bar. The navy is the palette's core dark blue, the same in every theme.
export const utilityBar = style([
  atoms({
    backgroundColor: 'coreDarkBlue',
  }),
  {
    color: vars.color.semantic.text.copy.light,
  },
  responsiveStyle({
    mobile: {
      paddingTop: calc.divide(vars.space.xsmall.mobile, 2),
      paddingBottom: calc.divide(vars.space.xsmall.mobile, 2),
      paddingLeft: vars.space.small.mobile,
      paddingRight: vars.space.small.mobile,
    },
    tablet: {
      paddingLeft: vars.space.small.tablet,
      paddingRight: vars.space.small.tablet,
    },
  }),
]);

export const utilityBarBounded = style({
  paddingLeft: 0,
  paddingRight: 0,
});

export const utilityList = style([
  atoms({
    reset: 'ul',
    display: 'flex',
    justifyContent: 'flexEnd',
    alignItems: 'center',
  }),
  {
    columnGap: vars.space.small.mobile,
    flexWrap: 'wrap',
  },
]);

export const utilityLink = style({
  color: 'inherit',
  textDecoration: 'none',
  borderRadius: calc.divide(vars.borderRadius.topLeft.button, 2),
  selectors: {
    '&:hover': {
      textDecoration: vars.textDecoration.linkHoverFocus,
    },
    ...getFocusSelectors(vars.color.semantic.menu.highlight.focus),
  },
});

export const appName = style({
  borderLeftStyle: 'solid',
  borderLeftWidth: vars.borderWidth.small,
  borderLeftColor: 'currentColor',
  paddingLeft: vars.space.small.mobile,
  textTransform: 'uppercase',
  // The design wraps the app name onto two short lines; the theme has no token for this width
  maxWidth: rem(160),
});

export const nav = style([
  atoms({
    reset: 'ul',
    display: 'flex',
  }),
  {
    alignItems: 'stretch',
    columnGap: vars.space.medium.mobile,
    height: '100%',
  },
]);

export const navLink = style([
  atoms({
    display: 'flex',
    alignItems: 'center',
  }),
  {
    height: '100%',
    color: 'inherit',
    textDecoration: 'none',
    borderBottomStyle: 'solid',
    borderBottomWidth: vars.borderWidth.medium,
    borderBottomColor: 'transparent',
    // Keeps the label vertically centred while the underline sits at the bottom
    borderTopStyle: 'solid',
    borderTopWidth: vars.borderWidth.medium,
    borderTopColor: 'transparent',
    selectors: {
      '&:hover, &[aria-current="page"]': {
        borderBottomColor: 'currentColor',
      },
      ...getFocusSelectors(vars.color.semantic.menu.highlight.focus),
    },
  },
]);

// Lets the in-bar navigation fill the bar's height, so the current-page underline sits under the label
export const navWrapper = style({
  alignSelf: 'stretch',
});

export const account = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  textAlign: 'right',
});

// Outlined in the text colour, so it works on the light and the dark header
export const accountAction = style([
  atoms({
    display: 'inlineFlex',
    alignItems: 'center',
  }),
  {
    color: 'inherit',
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderWidth: vars.borderWidth.small,
    borderColor: 'currentColor',
    borderRadius: vars.borderRadiusAll.tags,
    paddingTop: calc.divide(vars.space.xsmall.mobile, 2),
    paddingBottom: calc.divide(vars.space.xsmall.mobile, 2),
    paddingLeft: vars.space.small.mobile,
    paddingRight: vars.space.small.mobile,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    selectors: {
      '&:hover': {
        textDecoration: vars.textDecoration.linkHoverFocus,
      },
      ...getFocusSelectors(vars.color.semantic.menu.highlight.focus),
    },
  },
]);
