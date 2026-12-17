import { style } from '@vanilla-extract/css';

import { recipe } from '@vanilla-extract/recipes';

import { calc } from '@vanilla-extract/css-utils';

import { focusSelectorsStyles } from '@/src/utils/custom';

import { vars } from '../../themes/vars.css';
import { responsiveStyle } from '../../css/responsiveStyle';
import { boldText, text } from '../Text/Text.css';

export const boldLinks = style({
  //
});

export const noVisited = style({
  //
});

export const linkVariants = {
  noVisited: {
    true: {},
    false: {
      selectors: {
        '&:visited': {
          color: vars.color.semantic.text.links.visited,
        },
        [`${noVisited} &`]: {
          color: vars.color.semantic.text.links.active,
        },
      },
    },
  },
  underline: {
    true: {
      selectors: {
        '&:hover': {
          textDecoration: 'none',
        },
      },
      textDecoration: 'underline',
    },
    false: {},
  },
  // No underline at rest at any width (the base underlines from tablet up), only on hover. For link lists such as
  // an "On this page" contents list, where every item is clearly a link
  hideUnderline: {
    true: [
      responsiveStyle({
        mobile: { textDecoration: 'none' },
        tablet: { textDecoration: 'none' },
      }),
      {
        selectors: {
          '&&:hover': {
            textDecoration: 'underline',
          },
        },
      },
    ],
    false: {},
  },
};

export const link = recipe({
  base: [
    responsiveStyle({
      mobile: { textDecoration: 'none' },
      tablet: { textDecoration: vars.textDecoration.linkNormal },
    }),
    {
      display: 'inline-flex',
      // The text is baseline-aligned (the icon opts out below), so the link's baseline is its text's first line and it
      // lines up with surrounding text
      alignItems: 'baseline',
      color: vars.color.semantic.text.links.active,
      cursor: 'pointer',
      transition: 'color 0.3s ease-out',
      borderRadius: calc.divide(vars.borderRadius.topLeft.button, 2),
      selectors: {
        // A link within a block of text must be distinguishable without relying on colour (WCAG 1.4.1).
        // Before `&:hover` so hover keeps its own decoration.
        [`${text} &`]: {
          textDecoration: 'underline',
        },
        '&:hover': {
          color: vars.color.semantic.text.links.hover,
          textDecoration: vars.textDecoration.linkHoverFocus,
        },
        [`${boldText} &`]: {
          fontWeight: 'bold',
        },
        [`${boldLinks} &`]: {
          fontWeight: 'bold',
        },

        ...focusSelectorsStyles,
      },
    },
  ],
  variants: linkVariants,
  defaultVariants: {
    noVisited: false,
  },
});

export const icon = style([
  { alignSelf: 'flex-start' },
  responsiveStyle({
    mobile: {
      marginRight: vars.space.small.mobile,
      marginTop: `calc((1lh - ${vars.space.xsmall.tablet}) / 2)`,
    },
    tablet: {
      marginRight: vars.space.xsmall.tablet,
      marginTop: `calc((1lh - ${vars.space.small.tablet}) / 2)`,
    },
  }),
  {
    selectors: {
      // Inside running text, size the chevron to the text and keep it close to the words around it
      [`${text} &`]: {
        width: '1em',
        height: '1em',
        marginTop: 'calc((1lh - 1em) / 2)',
        marginRight: calc.divide(vars.space.xsmall.mobile, 4),
      },
    },
  },
]);
