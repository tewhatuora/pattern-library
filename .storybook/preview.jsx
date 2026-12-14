import { withThemeFromJSXProvider } from '@storybook/addon-themes';

import { neutral, webSelfService, workforce } from '@healthnz/pattern-library-themes';

import { ThemeProvider } from '../packages/lib/src';

import sbParameters from './parameters';

import '@healthnz/pattern-library/styles';
import '@healthnz/pattern-library-themes/styles';

const decorators = [
  withThemeFromJSXProvider({
    themes: {
      ['Neutral']: neutral,
      ['Web Self-Service']: webSelfService,
      ['Workforce']: workforce,
    },
    defaultTheme: 'Workforce',
    Provider: ThemeProvider,
  }),
];

// Everything goes in this default export: with a default export, Storybook ignores named exports such as `parameters`.
// storySort must be a literal in this file, as Storybook reads it statically.
const preview = {
  tags: ['autodocs'],
  decorators,
  parameters: {
    ...sbParameters,
    options: {
      // Component sections and order follow the Figma library (Web Self-service Library), so designers and developers
      // find components in the same place. Figma names that differ are noted.
      storySort: {
        order: [
          // Templates first: whole pages are the most useful starting point (workforce review, item 13)
          'Templates',
          ['Workforce', ['SignIn', 'Dashboard', 'Detail', 'Form'], 'Layouts'],
          'Overview',
          'Themes',
          'Transactional Components',
          [
            'Accordion',
            'Alert',
            'Avatar',
            'Badge',
            'Banner',
            'Breadcrumbs',
            'Button',
            'Card',
            'Checkbox',
            'CheckboxGroup',
            'Divider',
            'InputDropdown', // Dropdown
            'InputLabel', // FormLabels
            'InputMessage',
            'InputField',
            'InputText',
            'Textarea',
            'InputPhone', // InputPhoneInternational
            'Loader',
            'Notice',
            'RadioGroup', // RadioButton
            'InputSearch', // Search
            'Tabs', // Tab
            'Table',
            'SummaryList',
            'Tag',
            'TextLink', // Text link
            'TextLinkButton',
            'ToggleButton',
            'ToggleSwitch',
            'Tooltip',
          ],
          'Content Components',
          'Patterns',
          [
            'ActivityTimeline',
            'AnchorLink',
            'ContentsList',
            'Dialog',
            'FeatureTile',
            'Footer',
            'Header',
            'HeroBlock',
            'InputDate',
            'InputPassword',
            'Pagination',
            'List',
            'PersonSelector',
            'Navigation',
            'StepTracker',
          ],
          // Not in the Figma library
          'Components',
          'Layout',
          'Typography',
        ],
      },
    },
  },
};

export default preview;
