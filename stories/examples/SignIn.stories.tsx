import type { Meta, StoryObj } from '@storybook/react-vite';

import { SignInPage } from './SignInPage';
import { templateParameters } from './templateParameters';

/** Centred card with the app name and a single sign-on button. Renders in every theme. */
export default {
  title: 'Templates/Sign in',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry under Templates
  parameters: templateParameters,
} satisfies Meta;

export const SignIn: StoryObj = { name: 'Sign in', render: () => <SignInPage /> };
