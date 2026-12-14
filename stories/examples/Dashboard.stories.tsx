import type { Meta, StoryObj } from '@storybook/react-vite';

import { DashboardPage } from './DashboardPage';
import { templateParameters } from './templateParameters';

/** Greeting and stat tiles in a white band, then a table of records. Built on the shared base page (`AppPage.tsx`). */
export default {
  title: 'Templates/Dashboard',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry under Templates
  parameters: templateParameters,
} satisfies Meta;

export const Dashboard: StoryObj = { render: () => <DashboardPage /> };
