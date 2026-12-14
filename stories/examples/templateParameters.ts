import type { Parameters } from '@storybook/react-vite';

// Shared by the template stories. Each template file also sets `tags: ['!autodocs']` itself (Storybook reads tags
// statically, so they can't be imported) and has one story named like its title, so it shows as a single entry.
export const templateParameters: Parameters = {
  layout: 'fullscreen',
  controls: { disable: true },
  // Widths and the main and side layout only show on wide screens
  chromatic: { viewports: [375, 1280, 1920] },
};
