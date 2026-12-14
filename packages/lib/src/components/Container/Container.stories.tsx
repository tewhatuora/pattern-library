import type { Meta, StoryObj } from '@storybook/react-vite';

import { Container, ContainerProps } from './Container';
import { Box } from '../Box/Box';
import { Card } from '../Card/Card';
import { Column } from '../Columns/Column';
import { Row } from '../Columns/Row';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  parameters: {
    layout: 'fullscreen',
    // Widths only show on wide screens
    chromatic: { viewports: [1280, 1920] },
  },
  argTypes: {
    contentWidth: {
      options: [undefined, 'wide', 'narrow'],
      control: { type: 'select' },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Container>;

const Content = ({ label }: { label: string }) => (
  <Card>
    <Stack space="small">
      <Heading level={2}>{label}</Heading>
      <Text>
        Content sits inside the container. Resize the window: from 768px up the default keeps 120px side margins and
        grows without limit; `contentWidth` stops it at 1440px or 1024px and centres it.
      </Text>
    </Stack>
  </Card>
);

export const Default: Story = {
  args: {},
  render: (args: ContainerProps) => (
    <Box backgroundColor="neutral5" paddingY="medium">
      <Container {...args}>
        <Content label={args.contentWidth ? `contentWidth="${args.contentWidth}"` : 'Default (no maximum width)'} />
      </Container>
    </Box>
  ),
};

export const Wide: Story = { ...Default, args: { contentWidth: 'wide' } };

export const Narrow: Story = { ...Default, args: { contentWidth: 'narrow' } };

/** Workforce detail layout: wide container, main and side columns that stack below 1024px */
export const MainAndSide: Story = {
  render: () => (
    <Box backgroundColor="neutral5" paddingY="medium">
      <Container contentWidth="wide">
        <Row>
          {/* `desktop` alone doesn't reach the wide breakpoint, so set the side-by-side widths as `columns` */}
          <Column columns={8} mobile={12} tablet={12}>
            <Content label="Main column" />
          </Column>
          <Column columns={4} mobile={12} tablet={12}>
            <Content label="Side column" />
          </Column>
        </Row>
      </Container>
    </Box>
  ),
};
