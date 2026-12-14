import { style, styleVariants } from '@vanilla-extract/css';

import { getFocusSelectors } from '@/src/utils/custom';

import { globalTextStyle } from '../../hooks/typography';
import { responsiveStyle } from '../../css/responsiveStyle';
import { vars } from '../../themes/vars.css';

const dividerColor = vars.color.semantic.structure.divider.dark;
const focusColor = vars.color.semantic.controls.highlight.focus;

// A table wider than its space scrolls inside this box, so the page itself never scrolls sideways (e.g. at 200% zoom)
export const scroll = style({
  overflowX: 'auto',
  width: '100%',
  // Contains absolutely positioned content, such as visually hidden header text, so it can't widen the page
  position: 'relative',
  // Lets the caption size itself to this box (100cqw) instead of the wider table
  containerType: 'inline-size',
  // Draw the focus outline inside the box, so the overflow doesn't clip it
  outlineOffset: `calc(${vars.borderWidth.xlarge} * -1)`,
  selectors: { '&:focus-visible': { outline: `${vars.borderWidth.xlarge} solid ${focusColor}` } },
});

export const table = style({
  width: '100%',
  textAlign: 'left',
});

export const caption = style([
  globalTextStyle({ size: 'small' }),
  {
    textAlign: 'left',
    // Stays in view and as wide as the scroll box, so a wide table doesn't carry the caption off screen
    position: 'sticky',
    left: 0,
    width: '100cqw',
  },
  responsiveStyle({
    mobile: { paddingBottom: vars.space.xsmall.mobile },
    tablet: { paddingBottom: vars.space.xsmall.tablet },
  }),
]);

// Same technique as ScreenReadersOnly, which can't be used here because a caption must stay a direct child of the table
export const captionHidden = style({
  position: 'absolute',
  overflow: 'hidden',
  width: 1,
  height: 1,
  clip: 'rect(1px, 1px, 1px, 1px)',
  whiteSpace: 'nowrap',
});

const cellBase = style([
  globalTextStyle({ size: 'small' }),
  responsiveStyle({
    mobile: {
      paddingTop: vars.space.xsmall.mobile,
      paddingBottom: vars.space.xsmall.mobile,
      paddingLeft: vars.space.xsmall.mobile,
      paddingRight: vars.space.xsmall.mobile,
    },
    tablet: {
      paddingTop: vars.space.xsmall.tablet,
      paddingBottom: vars.space.xsmall.tablet,
      paddingLeft: vars.space.xsmall.tablet,
      paddingRight: vars.space.xsmall.tablet,
    },
  }),
  {
    textAlign: 'left',
    borderBottomWidth: vars.borderWidth.small,
    borderBottomStyle: 'solid',
    borderBottomColor: dividerColor,
  },
]);

// The header row has its own background token. Its bottom line is the same as the row lines.
export const headerCell = style([
  cellBase,
  {
    backgroundColor: vars.color.semantic.table.header.background,
    fontWeight: vars.textWeight.bold,
    verticalAlign: 'middle',
  },
]);

// Data cells align to the top, so a cell with two lines doesn't push its neighbours' text down
export const cell = style([cellBase, { verticalAlign: 'top' }]);

export const align = styleVariants({
  start: { textAlign: 'left' },
  end: { textAlign: 'right' },
});

// A sortable header is a button that fills the cell, so the whole label is the click target
export const sortButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.xsmall.mobile,
  padding: 0,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  font: 'inherit',
  color: 'inherit',
  textAlign: 'inherit',
  selectors: getFocusSelectors(focusColor),
});

export const message = style([
  cellBase,
  {
    textAlign: 'center',
    borderBottom: 'none',
  },
  responsiveStyle({
    mobile: { paddingTop: vars.space.large.mobile, paddingBottom: vars.space.large.mobile },
    tablet: { paddingTop: vars.space.large.tablet, paddingBottom: vars.space.large.tablet },
  }),
]);
