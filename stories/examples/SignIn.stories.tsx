import type { Meta, StoryObj } from '@storybook/react-vite';

import { SignInPage } from './SignInPage';

/** Centred card with the app name and a single sign-on button. Renders in every theme. */
const meta: Meta = {
  title: 'Templates/Sign in',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    // Widths and the main and side layout only show on wide screens
    chromatic: { viewports: [375, 1280, 1920] },
  },
};

export default meta;

export const SignIn: StoryObj = { name: 'Sign in', render: () => <SignInPage /> };
