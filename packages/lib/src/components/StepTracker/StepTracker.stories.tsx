import { StepTrackerRootProps } from './Root';
import { StepTracker } from './StepTracker';
import { Card } from '../Card/Card';
import { Divider } from '../Divider/Divider';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import Docs from './StepTracker.docs.mdx';
import DocsPage from '../../../utils/DocsPage';
import { Variant, VariantSections, Variants } from '../../../../../stories/components';

export default {
  title: 'Patterns/StepTracker',
  component: StepTracker.Root,
  subcomponents: {
    Root: StepTracker.Root,
    Step: StepTracker.Step,
  },
  argTypes: {
    label: { control: { type: 'text' } },
    orientation: {
      options: ['horizontal', 'vertical'],
      control: { type: 'radio' },
    },
    className: { control: false },
    children: { control: false },
  },
  args: {
    label: 'Form progress',
    orientation: 'horizontal',
  },
  parameters: {
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
};

export const Default = (args: StepTrackerRootProps) => (
  <StepTracker.Root {...args}>
    <StepTracker.Step status="complete">Details</StepTracker.Step>
    <StepTracker.Step status="current">Documents</StepTracker.Step>
    <StepTracker.Step>Review</StepTracker.Step>
  </StepTracker.Root>
);

const stages = ['Request submitted', 'Central team review', 'Submitted to Police', 'Result and decision', 'Outcome'];

export const Overview = () => (
  <VariantSections>
    <Variants minWidth="100%" title="Horizontal (form steps)">
      <Variant label="First step current">
        <StepTracker.Root label="Form progress">
          <StepTracker.Step status="current">Details</StepTracker.Step>
          <StepTracker.Step>Documents</StepTracker.Step>
          <StepTracker.Step>Review</StepTracker.Step>
        </StepTracker.Root>
      </Variant>
      <Variant label="Later step current: earlier steps show a tick">
        <StepTracker.Root label="Form progress, later step">
          <StepTracker.Step status="complete">Details</StepTracker.Step>
          <StepTracker.Step status="complete">Documents</StepTracker.Step>
          <StepTracker.Step status="current">Review</StepTracker.Step>
        </StepTracker.Root>
      </Variant>
      <Variant label="Long labels wrap">
        <div style={{ maxWidth: '360px' }}>
          <StepTracker.Root label="Form progress, long labels">
            <StepTracker.Step status="current">Manager and individual details</StepTracker.Step>
            <StepTracker.Step>Supporting documents</StepTracker.Step>
            <StepTracker.Step>Review and submit</StepTracker.Step>
          </StepTracker.Root>
        </div>
      </Variant>
    </Variants>
    <Variants minWidth="280px" title="Vertical (case stages)">
      <Variant label="All complete">
        <StepTracker.Root label="Stages" orientation="vertical">
          {stages.map((stage) => (
            <StepTracker.Step description="Completed" key={stage} status="complete" statusText="">
              {stage}
            </StepTracker.Step>
          ))}
        </StepTracker.Root>
      </Variant>
      <Variant label="In progress">
        <StepTracker.Root label="Stages in progress" orientation="vertical">
          <StepTracker.Step description="Completed 23 Oct 2026" status="complete">
            Request submitted
          </StepTracker.Step>
          <StepTracker.Step description="With Central Safety Check Team" status="current">
            Central team review
          </StepTracker.Step>
          <StepTracker.Step>Submitted to Police</StepTracker.Step>
          <StepTracker.Step>Result and decision</StepTracker.Step>
        </StepTracker.Root>
      </Variant>
    </Variants>
  </VariantSections>
);
Overview.parameters = { controls: { disable: true } };

/** The "Next action" card from the workforce detail page */
export const NextActionCard = () => (
  <div style={{ maxWidth: '360px' }}>
    <Card border noShadow>
      <Stack space="small">
        <Heading level={3}>Next action</Heading>
        <Text weight="bold">No action required</Text>
        <Text color="neutral75" size="small">
          With: No one · Due: —
        </Text>
        <Divider variant="light" />
        <Stack horizontal justifyContent="spaceBetween">
          <Text size="small" weight="bold">
            Stage
          </Text>
          <Text color="neutral75" size="small">
            Complete
          </Text>
        </Stack>
        <StepTracker.Root label="Stages" orientation="vertical">
          {stages.map((stage) => (
            <StepTracker.Step description="Completed" key={stage} status="complete" statusText="">
              {stage}
            </StepTracker.Step>
          ))}
        </StepTracker.Root>
      </Stack>
    </Card>
  </div>
);
NextActionCard.parameters = { controls: { disable: true } };
