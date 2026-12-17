import { MINIMAL_VIEWPORTS } from 'storybook/viewport';

import { ThemeProvider } from '../packages/lib/src';

import { neutral, webSelfService } from '../packages/themes';

import storybookTheme from './theme';

const themes = {
  [neutral.className]: neutral,
  [webSelfService.className]: webSelfService,
};

const sbParameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  // Axe violations fail the story's test. Disable a specific rule per story via `parameters.a11y.config`,
  // with a comment saying why, rather than relaxing this.
  a11y: { test: 'error' },
  backgrounds: { disable: true },
  viewport: {
    options: {
      ...MINIMAL_VIEWPORTS,
      // Common workforce screen width. Storybook's own Desktop option stops at 1280
      desktopLarge: { name: 'Large desktop', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
    },
  },
  docs: {
    // Docs pages use the same accessible Storybook theme as the sidebar and toolbar
    theme: storybookTheme,
    source: {
      type: 'code',
      excludeDecorators: true,
    },
    transformSource: (source) => {
      // ContrastWrapper is a component that wraps Story components in a `Card` with appropriate
      // variant prop, to show that dark mode should be used within a `Card`.
      return source.replaceAll(/<ContrastWrapper variant="dark">\n|\n<\/ContrastWrapper>/gi, '');
    },
  },
  themes: {
    default: 'Web Self-Service',
    clearable: false,
    list: [
      {
        name: 'Web Self-Service',
        class: webSelfService.className,
        color: webSelfService.tokens.color.primary100,
      },
      {
        name: 'Neutral',
        class: neutral.className,
        color: neutral.tokens.color.primary100,
      },
    ],
    target: 'root',
    Decorator: ({ themeClasses, children }) => {
      const theme = themes[themeClasses] || webSelfService;
      return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
    },
  },
};

export default sbParameters;
