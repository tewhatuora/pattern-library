import type { Meta, StoryObj } from '@storybook/react-vite';

import { DetailPage } from './DetailPage';
import { templateParameters } from './templateParameters';

/**
 * Title card, then summary lists beside the contents list, next action and activity timeline. Built on the shared base
 * page (`AppPage.tsx`).
 */
export default {
  title: 'Templates/Detail',
  tags: ['!autodocs'], // One story and no Docs page, so it shows as a single entry under Templates
  parameters: templateParameters,
} satisfies Meta;

export const Detail: StoryObj = { render: () => <DetailPage /> };
