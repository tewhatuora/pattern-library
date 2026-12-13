import { style } from '@vanilla-extract/css';
import { RecipeVariants, recipe } from '@vanilla-extract/recipes';

import { rem } from '@/src/css/helpers';

import { responsiveStyle } from '../../css/responsiveStyle';

import { atoms } from '../../css/atoms/atoms';

import { vars } from '../../themes/vars.css';

// Badges have their own background tokens, so status colours can differ from alert backgrounds
const badge = vars.color.semantic.badge.background;

const variant = {
  positive: {
    color: vars.color.semantic.notifications.alert.content.positive,
    backgroundColor: badge.positive,
  },
  info: {
    color: vars.color.semantic.notifications.alert.content.informative,
    backgroundColor: badge.info,
  },
  neutral: {
    color: vars.color.semantic.text.copy.dark,
    backgroundColor: badge.neutral,
  },
  caution: {
    color: vars.color.semantic.notifications.alert.content.caution,
    backgroundColor: badge.caution,
  },
  critical: {
    color: vars.color.semantic.notifications.alert.content.critical,
    backgroundColor: badge.critical,
  },
};

export type Variant = keyof typeof variant;

export const variants = recipe({
  base: style([
    atoms({
      display: 'inlineFlex',
      justifyContent: 'center',
      alignItems: 'center',
    }),
    // A minimum rather than a fixed height, so a label that wraps grows the badge instead of overflowing it. The radius
    // is half the single-line height: the same pill on one line, a rounded rectangle that doesn't clip the text on more.
    { textAlign: 'center' },
    responsiveStyle({
      mobile: {
        minHeight: rem(22),
        borderRadius: rem(11),
        paddingLeft: vars.space.xsmall.mobile,
        paddingRight: vars.space.xsmall.mobile,
      },
      tablet: {
        minHeight: rem(26),
        borderRadius: rem(13),
        paddingLeft: vars.space.xsmall.tablet,
        paddingRight: vars.space.xsmall.tablet,
      },
    }),
  ]),
  variants: {
    variant,
  },
  compoundVariants: [],
});

export type Variants = RecipeVariants<typeof variants>;
