import type { Meta, StoryObj } from '@storybook/react-vite';

import { Logo } from './Logo';
import { Box } from '../Box/Box';
import { Variant, VariantSections, Variants } from '../../../../../stories/components';

const meta: Meta<typeof Logo> = {
  title: 'Components/Logo',
  component: Logo,
  argTypes: {
    variant: { options: ['light', 'dark'], control: { type: 'radio' } },
    size: { options: ['small', 'medium'], control: { type: 'radio' } },
    href: { control: { type: 'text' } },
  },
};

export default meta;

export const Overview = () => (
  <VariantSections>
    <Variants>
      <Variant label='variant="light"'>
        <Logo />
      </Variant>
      <Variant label='variant="dark"'>
        <Box backgroundColor="coreDarkBlue" padding="small">
          <Logo variant="dark" />
        </Box>
      </Variant>
      <Variant label='size="small"'>
        <Logo size="small" />
      </Variant>
      <Variant label="As a link">
        <Logo href="#" />
      </Variant>
    </Variants>
  </VariantSections>
);
Overview.parameters = { controls: { disable: true } };

export const Default: StoryObj<typeof Logo> = { args: { href: '#' } };
