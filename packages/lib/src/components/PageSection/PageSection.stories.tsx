import type { Meta, StoryObj } from '@storybook/react-vite';

import { PageSection, PageSectionProps } from './PageSection';
import { Card } from '../Card/Card';
import { Container } from '../Container/Container';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import Docs from './PageSection.docs.mdx';
import DocsPage from '../../../utils/DocsPage';

const meta: Meta<typeof PageSection> = {
  title: 'Layout/PageSection',
  component: PageSection,
  parameters: {
    layout: 'fullscreen',
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
  argTypes: {
    tone: {
      options: ['base', 'raised'],
      control: { type: 'radio' },
    },
    as: {
      options: ['div', 'section', 'main'],
      control: { type: 'select' },
    },
    children: { control: false },
    className: { control: false },
  },
  args: {
    tone: 'base',
    paddingY: 'large',
  },
};

export default meta;

type Story = StoryObj<typeof PageSection>;

export const Default: Story = {
  render: (args: PageSectionProps) => (
    <PageSection {...args}>
      <Container contentWidth="wide">
        <Card border noShadow>
          <Text>A card on the page background.</Text>
        </Card>
      </Container>
    </PageSection>
  ),
};

/** A white band above the grey page, as on the workforce dashboard */
export const Bands: Story = {
  render: () => (
    <>
      <PageSection paddingY="large" tone="raised">
        <Container contentWidth="wide">
          <Stack space="small">
            <Heading level={1}>Kia ora, Test User</Heading>
            <Text as="p">tone=&quot;raised&quot;: a white band, for a greeting or a step tracker.</Text>
          </Stack>
        </Container>
      </PageSection>
      <PageSection as="main" paddingY="large">
        <Container contentWidth="wide">
          <Card border noShadow>
            <Text>tone=&quot;base&quot;: the page colour behind the cards.</Text>
          </Card>
        </Container>
      </PageSection>
    </>
  ),
  parameters: { controls: { disable: true } },
};
