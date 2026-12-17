import { calc } from '@vanilla-extract/css-utils';

import { recipe } from '@vanilla-extract/recipes';

import { focusSelectorsStyles } from '@/src/utils/custom';

import { vars } from '../../themes/vars.css';
import { boldText, text } from '../Text/Text.css';
import { boldLinks, noVisited } from '../AnchorLink/AnchorLink.css';

export const linkVariants = {
  noVisited: {
    true: {},
    false: {},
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
};

export const link = recipe({
  base: {
    display: 'inline',
    color: vars.color.semantic.text.links.active,
    textDecoration: vars.textDecoration.linkNormal,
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
  variants: linkVariants,
  defaultVariants: {
    noVisited: false,
  },
});

export const inlineIcon = recipe({
  base: {
    verticalAlign: 'middle',
    display: 'inline-flex',
    transform: 'translateY(-9%)',
  },
  variants: {
    iconPosition: {
      left: {
        marginRight: vars.space.xsmall.mobile,
      },
      right: {
        marginLeft: vars.space.xsmall.mobile,
      },
    },
    noVisited: {
      true: {},
      false: {
        selectors: {
          'a:visited &': {
            color: vars.color.semantic.text.links.visited,
          },
          [`${noVisited} &`]: {
            color: vars.color.semantic.text.links.active,
          },
        },
      },
    },
  },
  defaultVariants: {
    noVisited: false,
  },
});
