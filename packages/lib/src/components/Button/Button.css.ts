import { RecipeVariants, recipe } from '@vanilla-extract/recipes';
import { createVar, style, styleVariants } from '@vanilla-extract/css';

import { calc } from '@vanilla-extract/css-utils';

import { rem } from '@/src/css/helpers';

import { getFocusSelectors } from '@/src/utils/custom';

import { atoms } from '../../css/atoms/atoms';
import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

export const BUTTON_HEIGHT_MOBILE = vars.space.xxlarge.tablet;
export const BUTTON_HEIGHT_TABLET = calc.add(vars.space.xxlarge.tablet, calc.divide(vars.space.xsmall.tablet, 4));

export const root = style({
  color: 'inherit',
  cursor: 'pointer',
});

const gapVar = createVar();

// Size of the primary, secondary and tertiary buttons: a minimum height with vertical padding, so long labels can wrap
// and grow the button
const filled = style(
  responsiveStyle({
    mobile: {
      minHeight: BUTTON_HEIGHT_MOBILE,
      paddingBlock: vars.space.small.mobile,
    },
    tablet: {
      minHeight: BUTTON_HEIGHT_TABLET,
      paddingBlock: vars.space.xsmall.tablet,
    },
  }),
);

// The theme has no token for the button text's line height
export const label = style({
  lineHeight: 1.3,
});

export const buttonVariants = {
  variant: {
    // Used in TextLinkButton and InputPassword
    link: style([
      {
        display: 'inline-flex',
        width: 'auto',
        height: 'auto',
        color: vars.color.semantic.text.links.active,
        textDecoration: vars.textDecoration.linkNormal,
        borderRadius: calc.divide(vars.borderRadius.topLeft.button, 2),
        borderWidth: 0,
        ':hover': {
          color: vars.color.semantic.text.links.hover,
          textDecoration: vars.textDecoration.linkHoverFocus,
        },
        selectors: {
          '&[disabled], &[disabled]:hover': {
            color: vars.color.semantic.text.copy.disabled,
            textDecoration: vars.textDecoration.linkNormal,
          },
          ...getFocusSelectors(vars.color.semantic.button.textLink.highlight.focus),
        },
      },
      responsiveStyle({
        mobile: {
          vars: {
            [gapVar]: calc.divide(vars.space.xsmall.mobile, 2),
          },
        },
        tablet: {
          vars: {
            [gapVar]: calc.multiply(vars.space.xsmall.mobile, 1.25),
          },
        },
      }),
    ]),
    // Text-only action beside other buttons, e.g. Cancel in a form button group: the secondary button's text
    // colour, underlined only on hover
    plain: style({
      display: 'inline-flex',
      height: 'auto',
      color: vars.color.semantic.button.secondary.content.normal,
      textDecoration: 'none',
      borderRadius: calc.divide(vars.borderRadius.topLeft.button, 2),
      ':hover': {
        color: vars.color.semantic.button.secondary.content.normal,
        textDecoration: 'underline',
      },
      selectors: {
        '&[disabled], &[disabled]:hover': {
          color: vars.color.semantic.button.secondary.content.disabled,
          textDecoration: 'none',
        },
        ...getFocusSelectors(vars.color.semantic.button.secondary.highlight.focus),
      },
    }),
    primary: [
      filled,
      {
        color: vars.color.semantic.button.primary.content.normal,
        backgroundColor: vars.color.semantic.button.primary.background.normal,
        borderColor: vars.color.semantic.button.primary.border.normal,
        ':hover': {
          color: vars.color.semantic.button.primary.content.hover,
          backgroundColor: vars.color.semantic.button.primary.background.hover,
          borderColor: vars.color.semantic.button.primary.border.hover,
        },
        // Only for keyboard focus: a button clicked with the mouse keeps focus, and `:focus` would hide its hover colours
        ':focus-visible': {
          color: vars.color.semantic.button.primary.content.normal,
          backgroundColor: vars.color.semantic.button.primary.background.focused,
          borderColor: vars.color.semantic.button.primary.border.focused,
        },
        ':active': {
          color: vars.color.semantic.button.primary.content.normal,
          backgroundColor: vars.color.semantic.button.primary.background.pressed,
          borderColor: vars.color.semantic.button.primary.border.pressed,
          outline: 'none',
        },
        selectors: {
          '&[disabled]': {
            color: vars.color.semantic.button.primary.content.disabled,
            backgroundColor: vars.color.semantic.button.primary.background.disabled,
            borderColor: vars.color.semantic.button.primary.border.disabled,
          },
          ...getFocusSelectors(vars.color.semantic.button.primary.highlight.focus),
        },
      },
    ],
    secondary: [
      filled,
      {
        color: vars.color.semantic.button.secondary.content.normal,
        backgroundColor: vars.color.semantic.button.secondary.background.normal,
        borderColor: vars.color.semantic.button.secondary.border.normal,
        ':hover': {
          color: vars.color.semantic.button.secondary.content.hover,
          backgroundColor: vars.color.semantic.button.secondary.background.hover,
          borderColor: vars.color.semantic.button.secondary.border.hover,
        },
        ':focus-visible': {
          color: vars.color.semantic.button.secondary.content.normal,
          backgroundColor: vars.color.semantic.button.secondary.background.focused,
          borderColor: vars.color.semantic.button.secondary.border.focused,
        },
        ':active': {
          color: vars.color.semantic.button.secondary.content.normal,
          backgroundColor: vars.color.semantic.button.secondary.background.pressed,
          borderColor: vars.color.semantic.button.secondary.border.pressed,
          outline: 'none',
        },
        selectors: {
          '&[disabled]': {
            color: vars.color.semantic.button.secondary.content.disabled,
            backgroundColor: vars.color.semantic.button.secondary.background.disabled,
            borderColor: vars.color.semantic.button.secondary.border.disabled,
          },
          ...getFocusSelectors(vars.color.semantic.button.secondary.highlight.focus),
        },
      },
    ],
    tertiary: [
      filled,
      {
        color: vars.color.semantic.button.tertiary.content.normal,
        backgroundColor: vars.color.semantic.button.tertiary.background.normal,
        borderColor: vars.color.semantic.button.tertiary.border.normal,
        ':hover': {
          color: vars.color.semantic.button.tertiary.content.normal,
          backgroundColor: vars.color.semantic.button.tertiary.background.hover,
          borderColor: vars.color.semantic.button.tertiary.border.hover,
        },
        ':focus-visible': {
          color: vars.color.semantic.button.tertiary.content.normal,
          backgroundColor: vars.color.semantic.button.tertiary.background.focused,
          borderColor: vars.color.semantic.button.tertiary.border.focused,
        },
        ':active': {
          color: vars.color.semantic.button.tertiary.content.normal,
          backgroundColor: vars.color.semantic.button.tertiary.background.pressed,
          borderColor: vars.color.semantic.button.tertiary.border.pressed,
          outline: 'none',
        },
        selectors: {
          '&[disabled]': {
            color: vars.color.semantic.button.tertiary.content.disabled,
            backgroundColor: vars.color.semantic.button.tertiary.background.disabled,
            borderColor: vars.color.semantic.button.tertiary.border.disabled,
          },
          ...getFocusSelectors(vars.color.semantic.button.tertiary.highlight.focus),
        },
      },
    ],
  },
};
export const button = recipe({
  base: style([
    atoms({
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      transitionDuration: '150',
      transitionProperty: 'default',
      transitionTimingFunction: 'inOut',
    }),
    {
      borderTopLeftRadius: vars.borderRadius.topLeft.button,
      borderTopRightRadius: vars.borderRadius.topRight.button,
      borderBottomRightRadius: vars.borderRadius.bottomRight.button,
      borderBottomLeftRadius: vars.borderRadius.bottomLeft.button,
      borderStyle: 'solid',
      borderWidth: vars.borderWidth.small,
      selectors: {
        '&[disabled]': {
          cursor: 'not-allowed',
        },
      },
    },
    responsiveStyle({
      mobile: {
        vars: {
          [gapVar]: vars.space.xsmall.mobile,
        },
      },
      tablet: {
        vars: {
          [gapVar]: vars.space.xsmall.tablet,
        },
      },
    }),
  ]),
  // `width` and `size` are written inline, so the recipe emits them after `base` and after the `variant` styles above:
  // they win over both. `size` comes last so the small padding beats the auto-width padding.
  variants: {
    ...buttonVariants,
    width: {
      // Full width on mobile, up to 396px from tablet up (the original behaviour)
      full: responsiveStyle({
        mobile: { width: '100%' },
        tablet: { width: '100%', maxWidth: rem(396) },
      }),
      // As wide as the label, as in workforce screens
      // `fit-content`, not `auto`: the button is a flex container, so `auto` would still fill its parent
      auto: responsiveStyle({
        mobile: { width: 'fit-content', maxWidth: 'none', paddingInline: vars.space.medium.mobile },
        // Keep the label on one line from tablet up, so a row of buttons doesn't squeeze them; mobile can wrap
        tablet: {
          width: 'fit-content',
          maxWidth: 'none',
          paddingInline: vars.space.medium.tablet,
          whiteSpace: 'nowrap',
        },
      }),
    },
    size: {
      medium: {},
      // Compact, for table rows and dense toolbars. 32px high (the large spacing step on mobile)
      // Set at both breakpoints: vanilla-extract emits media rules last, so a mobile-only value would lose to the
      // medium size's tablet height
      small: responsiveStyle({
        mobile: {
          minHeight: vars.space.large.mobile,
          paddingBlock: calc.divide(vars.space.xsmall.mobile, 2),
          paddingInline: vars.space.small.mobile,
        },
        tablet: {
          minHeight: vars.space.large.mobile,
          paddingBlock: calc.divide(vars.space.xsmall.mobile, 2),
          paddingInline: vars.space.small.mobile,
        },
      }),
    },
  },
  // Undo the bordered, padded button for the link variant
  // Undo the bordered, padded button for the text-only variants. Set at both breakpoints for the same reason as `small`
  compoundVariants: (['link', 'plain'] as const).map((variant) => ({
    variants: { variant },
    style: responsiveStyle({
      mobile: { width: 'auto', maxWidth: 'none', borderWidth: 0, minHeight: 'auto', padding: 0 },
      tablet: { width: 'auto', maxWidth: 'none', borderWidth: 0, minHeight: 'auto', padding: 0 },
    }),
  })),
  defaultVariants: {
    variant: 'primary',
    width: 'full',
    size: 'medium',
  },
});

export type Variants = RecipeVariants<typeof button>;

/* ###############################
 * Margins are used instead of flex gap because iOS Safari <14.5 does not support it.
 *
 * This is the most readable solution I thought of. I think this is clearer than using `flex-directon: row-reverse;`
 *  which would require a variant on the ButtonRoot and a variant (or conditional className) on the Icon (because
 *  you have to choose whether the margin is to the left or right).
 */
export const icon = styleVariants({
  left: {
    selectors: {
      '&:not(:only-child)': {
        marginRight: gapVar,
      },
    },
  },
  right: {
    selectors: {
      '&:not(:only-child)': {
        marginLeft: gapVar,
      },
    },
  },
});
