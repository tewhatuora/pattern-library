import type { Meta, StoryObj } from '@storybook/react-vite';

import ContentPageTemplate from './ContentPage';

/** Public content page with the light header and side navigation. */
const meta: Meta = {
  title: 'Templates/Content page',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    // Widths and the main and side layout only show on wide screens
    chromatic: { viewports: [375, 1280, 1920] },
  },
  decorators: [
    // The `Header` has fixed position, so need to wrap it in a transform so it renders inside the story.
    // That also makes the closed mobile navigation (moved off screen to the right) widen the page, so clip it.
    (Story) => (
      <div style={{ transform: 'translate(0,0)', overflowX: 'clip' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const ContentPage: StoryObj = { name: 'Content page', render: () => <ContentPageTemplate /> };
