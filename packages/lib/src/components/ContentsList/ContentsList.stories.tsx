import { ContentsList, ContentsListProps } from './ContentsList';
import { Card } from '../Card/Card';

import Docs from './ContentsList.docs.mdx';
import DocsPage from '../../../utils/DocsPage';

export default {
  title: 'Patterns/ContentsList',
  component: ContentsList,
  argTypes: {
    title: { control: { type: 'text' } },
    items: { control: 'object' },
    component: { control: false },
    className: { control: false },
  },
  args: {
    title: 'On this page',
    items: [
      { label: 'Case summary', href: '#case-summary' },
      { label: 'Key dates', href: '#key-dates' },
      { label: 'Worker details', href: '#worker-details' },
      { label: 'Role and placement', href: '#role-and-placement' },
      { label: 'Safety check details', href: '#safety-check-details' },
      { label: 'Documents', href: '#documents' },
      { label: 'Notes and communications', href: '#notes' },
    ],
  },
  parameters: {
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
};

export const Default = (args: ContentsListProps) => <ContentsList {...args} />;

/** As on the workforce detail page: at the top of the side column, in a card */
export const InACard = (args: ContentsListProps) => (
  <div style={{ maxWidth: '360px' }}>
    <Card border noShadow>
      <ContentsList {...args} />
    </Card>
  </div>
);
