import type { Meta, StoryObj } from '@storybook/react-vite';

import { DetailPage } from './DetailPage';

/**
 * Title card, then summary lists beside the contents list, next action and activity timeline. Built on the shared base
 * page (`AppPage.tsx`).
 */
const meta: Meta = {
  title: 'Templates/Detail',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    // Widths and the main and side layout only show on wide screens
    chromatic: { viewports: [375, 1280, 1920] },
  },
};

export default meta;

export const Detail: StoryObj = { render: () => <DetailPage /> };
