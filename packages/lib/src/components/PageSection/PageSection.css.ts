import { style, styleVariants } from '@vanilla-extract/css';

import { vars } from '../../themes/vars.css';

// Semantic backgrounds aren't available as Box props, so the page colours are set here
export const tone = styleVariants({
  // The page colour behind cards (pale grey in Workforce)
  base: { width: '100%', backgroundColor: vars.color.semantic.structure.background.base },
  // A white band, e.g. a greeting with stat tiles, or a step tracker under the header
  raised: { width: '100%', backgroundColor: vars.color.semantic.card.background },
});

// At least the height of the screen, e.g. a sign-in page with nothing else on it. `dvh` leaves out mobile browser bars.
export const fillHeight = style({
  minHeight: '100vh',
  '@supports': { '(min-height: 100dvh)': { minHeight: '100dvh' } },
});
