import { create } from 'storybook/theming';

// Storybook's own interface, the same for every theme. Light, so Storybook's built-in contrast holds everywhere
// (its single "muted" colour can't suit a dark sidebar and a light toolbar at once). Colours are the Health NZ
// emerald family; every text pair is at least 4.5:1 and every border or icon at least 3:1.
const emerald = '#004d51'; // 9.6:1 on white, 8.3:1 on the sidebar
const text = '#1c1c1c';
const muted = '#4a5759'; // 6.5:1 on the sidebar, 7.5:1 on white

export default create({
  base: 'light',
  brandTitle: 'Pattern Library',
  brandUrl: '/',
  brandImage: './patternlibrary.svg',
  brandTarget: '_self',

  colorPrimary: emerald,
  colorSecondary: emerald,

  // UI
  appBg: '#f0f3f8',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appHoverBg: '#e6f0f0',
  appBorderColor: '#d5dbe0',
  appBorderRadius: 8,

  // Typography
  fontBase: '"Public Sans", sans-serif',
  fontCode: 'monospace',

  // Text colours
  textColor: text,
  textInverseColor: '#ffffff',
  textMutedColor: muted,

  // Toolbar default and active colours
  barTextColor: muted,
  barHoverColor: emerald,
  barSelectedColor: emerald,
  barBg: '#ffffff',

  // Form colours
  buttonBg: '#ffffff',
  buttonBorder: '#595959',
  booleanBg: '#e6f0f0',
  booleanSelectedBg: '#ffffff',
  inputBg: '#ffffff',
  inputBorder: '#595959',
  inputTextColor: text,
  inputBorderRadius: 8,
});
