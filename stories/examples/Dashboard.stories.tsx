import type { Meta, StoryObj } from '@storybook/react-vite';

import { DashboardPage } from './DashboardPage';

/** Greeting and stat tiles in a white band, then a table of records. Built on the shared base page (`AppPage.tsx`). */
const meta: Meta = {
  title: 'Templates/Dashboard',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    // Widths and the main and side layout only show on wide screens
    chromatic: { viewports: [375, 1280, 1920] },
  },
};

export default meta;

export const Dashboard: StoryObj = { render: () => <DashboardPage /> };
