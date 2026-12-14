import type { Meta, StoryObj } from '@storybook/react-vite';

import ContentPageTemplate from './ContentPage';
import { templateParameters } from './templateParameters';

/** Public content page with the light header and side navigation. */
export default {
  title: 'Templates/Content page',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry under Templates
  parameters: { ...templateParameters, layout: 'padded' },
  decorators: [
    // The `Header` has fixed position, so need to wrap it in a transform so it renders inside the story.
    // That also makes the closed mobile navigation (moved off screen to the right) widen the page, so clip it.
    (Story) => (
      <div style={{ transform: 'translate(0,0)', overflowX: 'clip' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export const ContentPage: StoryObj = { name: 'Content page', render: () => <ContentPageTemplate /> };
