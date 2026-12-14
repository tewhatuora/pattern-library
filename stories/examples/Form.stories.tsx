import type { Meta, StoryObj } from '@storybook/react-vite';

import { FormPage } from './FormPage';

/**
 * Step tracker, then a card per group of questions in a narrow column, and the form buttons. Built on the shared base
 * page (`AppPage.tsx`).
 */
const meta: Meta = {
  title: 'Templates/Form',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    // Widths and the main and side layout only show on wide screens
    chromatic: { viewports: [375, 1280, 1920] },
  },
};

export default meta;

export const Form: StoryObj = { render: () => <FormPage /> };
