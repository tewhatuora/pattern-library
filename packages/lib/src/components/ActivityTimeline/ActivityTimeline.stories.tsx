import { ActivityTimelineRootProps } from './Root';
import { ActivityTimeline } from './ActivityTimeline';
import { Card } from '../Card/Card';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';

import Docs from './ActivityTimeline.docs.mdx';
import DocsPage from '../../../utils/DocsPage';

export default {
  title: 'Patterns/ActivityTimeline',
  component: ActivityTimeline.Root,
  subcomponents: {
    Root: ActivityTimeline.Root,
    Item: ActivityTimeline.Item,
  },
  argTypes: {
    label: { control: { type: 'text' } },
    className: { control: false },
    children: { control: false },
  },
  args: {
    label: 'Activity',
  },
  parameters: {
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
};

const events = [
  {
    title: 'Clearance confirmed',
    byline: 'By central.team@tewhatuora.govt.nz (Central Safety Check Team)',
    status: 'Approved',
    date: '23 Oct 2026, 11:53 am',
    dateTime: '2026-10-23T11:53',
  },
  {
    title: 'Police result recorded',
    byline: 'By central.team@tewhatuora.govt.nz (Central Safety Check Team)',
    status: 'Clear result',
    date: '23 Oct 2026, 11:53 am',
    dateTime: '2026-10-23T11:53',
  },
  {
    title: 'Police submission recorded',
    byline: 'By central.team@tewhatuora.govt.nz (Central Safety Check Team)',
    status: 'Submitted to police',
    date: '23 Oct 2026, 11:52 am',
    dateTime: '2026-10-23T11:52',
  },
];

export const Default = (args: ActivityTimelineRootProps) => (
  <ActivityTimeline.Root {...args}>
    {events.map((event) => (
      <ActivityTimeline.Item key={event.title} {...event} />
    ))}
  </ActivityTimeline.Root>
);

/** As on the workforce detail page: in a side-column card under a heading */
export const InACard = () => (
  <div style={{ maxWidth: '360px' }}>
    <Card border noShadow>
      <Stack space="small">
        <Heading level={3}>Activity timeline</Heading>
        <ActivityTimeline.Root>
          {events.map((event) => (
            <ActivityTimeline.Item key={event.title} {...event} />
          ))}
          <ActivityTimeline.Item title="Case created" />
        </ActivityTimeline.Root>
      </Stack>
    </Card>
  </div>
);
InACard.parameters = { controls: { disable: true } };
