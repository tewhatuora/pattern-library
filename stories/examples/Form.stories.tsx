import type { Meta, StoryObj } from '@storybook/react-vite';

import { FormPage } from './FormPage';
import { templateParameters } from './templateParameters';

/**
 * Step tracker, then a card per group of questions in a narrow column, and the form buttons. Built on the shared base
 * page (`AppPage.tsx`).
 */
export default {
  title: 'Templates/Form',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry under Templates
  parameters: templateParameters,
} satisfies Meta;

export const Form: StoryObj = { render: () => <FormPage /> };
