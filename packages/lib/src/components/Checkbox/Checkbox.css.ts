import { globalStyle, style } from '@vanilla-extract/css';

import { rem } from '@/src/css/helpers';

import { getFocusSelectors } from '@/src/utils/custom';

import { atoms } from '../../css/atoms/atoms';
import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

export const wrapper = style([
  atoms({
    display: 'flex',
  }),
  {
    marginBottom: rem(20),

    selectors: {
      '&[aria-invalid="true"]': {
        color: vars.color.semantic.text.copy.error,
      },
    },
  },
]);

export const disabled = style({
  color: vars.color.semantic.text.copy.disabled,
});
export const error = style({
  color: vars.color.semantic.text.copy.error,
});

export const checkbox = style({
  all: 'unset',
  width: rem(20),
  height: rem(20),
  borderRadius: rem(4),
  borderStyle: 'solid',
  borderWidth: vars.borderWidth.medium,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flexShrink: '0',

  // Will be overridden by the selectors below
  borderColor: vars.color.semantic.inputs.elements.border.normal,
  backgroundColor: vars.color.semantic.inputs.fields.background.normal,

  ':hover': {
    backgroundColor: vars.color.semantic.inputs.elements.background.unselectedHover,
    borderColor: vars.color.semantic.inputs.elements.border.hover,
  },

  selectors: {
    '&:not([data-state="unchecked"])': {
      backgroundColor: vars.color.semantic.inputs.elements.background.selected,
    },
    '&:not([data-state="unchecked"]):hover': {
      backgroundColor: vars.color.semantic.inputs.elements.background.selectedHover,
      color: vars.color.semantic.icons.dark,
      borderColor: vars.color.semantic.inputs.elements.background.selectedHover,
    },

    // The following override `&:not([data-state="unchecked"]):hover`.
    // Otherwise the disabled and error hover styles are wrong.
    '&:disabled, &:disabled:hover': {
      cursor: 'not-allowed',
      borderColor: vars.color.semantic.inputs.elements.border.disabled,
      backgroundColor: vars.color.semantic.inputs.fields.background.normal,
    },
    '&:disabled:not([data-state="unchecked"]), &:disabled:not([data-state="unchecked"]):hover': {
      backgroundColor: vars.color.semantic.inputs.elements.background.disabled,
    },
    '&[aria-invalid="true"], &[aria-invalid="true"]:hover': {
      borderColor: vars.color.semantic.inputs.elements.border.error,
    },
    ...getFocusSelectors(vars.color.semantic.inputs.elements.highlight.focus),
  },
});

export const indicator = style({
  color: vars.color.semantic.icons.light,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});

globalStyle(`${indicator} > svg`, {
  fill: 'currentColor',
});

// Each width is its SVG's viewBox width, so the icon draws at the size it was drawn in the design
export const tickIcon = style({ width: rem(14) });
export const indeterminateIcon = style({ width: rem(12) });

globalStyle(`${checkbox}:not([data-state="unchecked"]):hover ${indicator}`, {
  color: vars.color.semantic.icons.dark,
});

export const label = style(
  responsiveStyle({
    mobile: { marginLeft: vars.space.xsmall.mobile },
    tablet: { marginLeft: vars.space.xsmall.tablet },
  }),
);
