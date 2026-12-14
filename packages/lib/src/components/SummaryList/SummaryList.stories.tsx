import { SummaryListRootProps } from './Root';
import { SummaryList } from './SummaryList';
import { Card } from '../Card/Card';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';

import Docs from './SummaryList.docs.mdx';
import DocsPage from '../../../utils/DocsPage';
import { Variant, VariantSections, Variants } from '../../../../../stories/components';

export default {
  title: 'Transactional Components/SummaryList',
  component: SummaryList.Root,
  subcomponents: {
    Root: SummaryList.Root,
    Item: SummaryList.Item,
  },
  argTypes: {
    columns: {
      options: [1, 2],
      control: { type: 'radio' },
    },
    className: { control: false },
    children: { control: false },
  },
  args: {
    columns: 2,
  },
  parameters: {
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
};

const caseSummary = [
  ['Required action', 'No action required'],
  ['Responsible', 'No one'],
  ['Due', '—'],
  ['Assigned team member', 'Unassigned'],
  ['Case reference', 'CWSC-26-0012'],
  ['Case type', 'New'],
  ['Workflow status', 'Approved'],
  ['Compliance status', 'Compliant'],
  ['Submission source', 'Manager self-service'],
  ['Created', '23 Oct 2026, 11:50 am'],
];

export const Default = (args: SummaryListRootProps) => (
  <SummaryList.Root {...args}>
    {caseSummary.map(([label, value]) => (
      <SummaryList.Item key={label} label={label}>
        {value}
      </SummaryList.Item>
    ))}
  </SummaryList.Root>
);

/** A summary card from the workforce detail page */
export const InACard = () => (
  <Card border noShadow>
    <Stack space="small">
      <Heading level={3}>Case summary</Heading>
      <Default columns={2} />
    </Stack>
  </Card>
);
InACard.parameters = { controls: { disable: true } };

export const Overview = () => (
  <VariantSections>
    <Variants minWidth="100%" title="Two columns (default)">
      <Variant label="columns={2}: one column below 768px">
        <Default columns={2} />
      </Variant>
    </Variants>
    <Variants minWidth="100%" title="One column">
      <Variant label="columns={1}, e.g. in a side column">
        <SummaryList.Root columns={1}>
          <SummaryList.Item label="Worker name">John Jimbo</SummaryList.Item>
          <SummaryList.Item label="Other names">—</SummaryList.Item>
        </SummaryList.Root>
      </Variant>
    </Variants>
    <Variants minWidth="320px" title="Long values">
      <Variant label="Long values wrap, and long words break">
        <SummaryList.Root columns={1}>
          <SummaryList.Item label="Submitted by">central.safety.check.team@tewhatuora.govt.nz</SummaryList.Item>
          <SummaryList.Item label="Position title">
            Registered midwife, community and lead maternity carer services
          </SummaryList.Item>
        </SummaryList.Root>
      </Variant>
    </Variants>
  </VariantSections>
);
Overview.parameters = { controls: { disable: true } };
