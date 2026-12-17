import { useState } from 'react';

import {
  Badge,
  BadgeProps,
  Button,
  Card,
  Column,
  Heading,
  Row,
  ScreenReadersOnly,
  Stack,
  Table,
  TableSortDirection,
  Text,
  TextLink,
} from '../../packages/lib/src/components';

import { AppPage } from './AppPage';

type Status = { label: string; variant: NonNullable<BadgeProps['variant']> };

// Status → badge colour: done green, closed or draft grey, waiting blue, needs input amber, failed red. Keep one mapping
// per app (PT-8).
const status = {
  approved: { label: 'Approved', variant: 'positive' },
  closed: { label: 'Closed', variant: 'neutral' },
  draft: { label: 'Draft', variant: 'neutral' },
  submitted: { label: 'Submitted', variant: 'info' },
  inReview: { label: 'In review', variant: 'info' },
  awaitingResult: { label: 'Awaiting external result', variant: 'info' },
  moreInformation: { label: 'More information required', variant: 'caution' },
  met: { label: 'Met', variant: 'positive' },
  notMet: { label: 'Not met', variant: 'critical' },
  pending: { label: 'Pending', variant: 'info' },
} satisfies Record<string, Status>;

type CaseRow = {
  person: string;
  reference: string;
  caseType: string;
  status: Status;
  outcome: Status;
  requiredAction: string;
  due: string;
  overdue?: boolean;
  assigned: string;
  updated: string;
};

const withReviewTeam = 'None from you. With the review team';

// Example data only: no real people. Varied lengths show how cells wrap.
const cases: CaseRow[] = [
  {
    person: 'Test Person A',
    reference: 'CASE-0012',
    caseType: 'New',
    status: status.approved,
    outcome: status.met,
    requiredAction: 'No action required',
    due: '—',
    assigned: '—',
    updated: '46 days ago',
  },
  {
    person: 'Test Person B With A Longer Name',
    reference: 'CASE-0072',
    caseType: 'New',
    status: status.closed,
    outcome: status.notMet,
    requiredAction: 'No action required',
    due: '—',
    assigned: '—',
    updated: '5 days ago',
  },
  {
    person: 'Test Person C',
    reference: 'CASE-0070',
    caseType: 'Renewal',
    status: status.draft,
    outcome: status.pending,
    requiredAction: 'Complete and submit request',
    due: '14 Dec 2026',
    assigned: '—',
    updated: '6 days ago',
  },
  {
    person: 'Test Person D',
    reference: 'CASE-0052',
    caseType: 'New',
    status: status.awaitingResult,
    outcome: status.pending,
    requiredAction: withReviewTeam,
    due: '14 Dec 2026',
    assigned: '—',
    updated: '14 days ago',
  },
  {
    person: 'Test Person E',
    reference: 'CASE-0062',
    caseType: 'New',
    status: status.submitted,
    outcome: status.pending,
    requiredAction: withReviewTeam,
    due: '29 Nov 2026',
    overdue: true,
    assigned: '—',
    updated: '14 days ago',
  },
  {
    person: 'Test Person F',
    reference: 'CASE-0011',
    caseType: 'Renewal',
    status: status.inReview,
    outcome: status.pending,
    requiredAction: withReviewTeam,
    due: '12 Nov 2026',
    overdue: true,
    assigned: '—',
    updated: '29 days ago',
  },
  {
    person: 'Test Person G',
    reference: 'CASE-0002',
    caseType: 'New',
    status: status.moreInformation,
    outcome: status.pending,
    requiredAction: 'Provide requested information',
    due: '27 Oct 2026',
    overdue: true,
    assigned: '—',
    updated: '49 days ago',
  },
];

const tiles = [
  { label: 'Requires your action', value: '17', caption: 'Yours to action', highlight: true },
  { label: 'In progress', value: '9', caption: 'With the review team' },
  { label: 'Approaching expiry', value: '0', caption: 'Within 90 days' },
  { label: 'Expired', value: '0', caption: 'Renew now' },
];

type SortColumn = 'person' | 'caseType' | 'status';

const sortValue = (row: CaseRow, column: SortColumn) => (column === 'status' ? row.status.label : row[column]);

const CasesTable = () => {
  const [sort, setSort] = useState<{ column: SortColumn; direction: 'ascending' | 'descending' } | null>(null);

  // In an app the server usually sorts. Without a sort, rows keep the order they came in (due date, then updated).
  const rows = sort
    ? [...cases].sort(
        (a, b) =>
          sortValue(a, sort.column).localeCompare(sortValue(b, sort.column)) *
          (sort.direction === 'ascending' ? 1 : -1),
      )
    : cases;

  const sortProps = (column: SortColumn) => ({
    sort: (sort?.column === column ? sort.direction : 'none') as TableSortDirection,
    onSort: () =>
      setSort({
        column,
        direction: sort?.column === column && sort.direction === 'ascending' ? 'descending' : 'ascending',
      }),
  });

  return (
    <Table.Root label="Cases">
      <Table.Caption>Cases you can see, ordered by due date and then by most recently updated.</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell {...sortProps('person')}>Person and case</Table.HeaderCell>
          <Table.HeaderCell {...sortProps('caseType')}>Case type</Table.HeaderCell>
          <Table.HeaderCell {...sortProps('status')}>Status</Table.HeaderCell>
          <Table.HeaderCell>Outcome</Table.HeaderCell>
          <Table.HeaderCell>Required action</Table.HeaderCell>
          <Table.HeaderCell>Due</Table.HeaderCell>
          <Table.HeaderCell>Assigned</Table.HeaderCell>
          <Table.HeaderCell>Updated</Table.HeaderCell>
          <Table.HeaderCell>
            <ScreenReadersOnly>Action</ScreenReadersOnly>
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.reference}>
            <Table.Cell rowHeader>
              <TextLink size="small" to={`#${row.reference}`}>
                {row.person}
              </TextLink>
              <Text color="neutral75" size="small">
                {row.reference}
              </Text>
            </Table.Cell>
            <Table.Cell>{row.caseType}</Table.Cell>
            <Table.Cell>
              <Badge variant={row.status.variant}>{row.status.label}</Badge>
            </Table.Cell>
            <Table.Cell>
              <Badge variant={row.outcome.variant}>{row.outcome.label}</Badge>
            </Table.Cell>
            <Table.Cell>{row.requiredAction}</Table.Cell>
            <Table.Cell>
              {row.due}
              {row.overdue && <Text size="small">(overdue)</Text>}
            </Table.Cell>
            <Table.Cell>{row.assigned}</Table.Cell>
            <Table.Cell>{row.updated}</Table.Cell>
            <Table.Cell>
              <Button aria-label={`Open ${row.reference}`} size="small" variant="secondary" width="auto">
                Open
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

/**
 * Dashboard page (PT-3): a white band with a greeting and stat tiles, then a table of cases in a card.
 */
export const DashboardPage = () => (
  <AppPage
    band={
      <Stack space="medium">
        <Stack space="small">
          <Heading level={1}>Kia ora, Test User</Heading>
          <Row>
            <Column columns={8} mobile={12} tablet={12}>
              <Text as="p">
                See the status of the cases in your area, and what needs your attention. You can start a case on behalf
                of any manager.
              </Text>
            </Column>
          </Row>
        </Stack>
        <Row>
          {tiles.map((tile) => (
            <Column columns={3} key={tile.label} mobile={12} tablet={6}>
              <Card border={tile.highlight ? undefined : true} noShadow tone={tile.highlight ? 'dark' : 'default'}>
                <Text size="small">{tile.label}</Text>
                <Text size="large" weight="bold">
                  {tile.value}
                </Text>
                <Text size="xsmall">{tile.caption}</Text>
              </Card>
            </Column>
          ))}
        </Row>
      </Stack>
    }
    current="Dashboard"
  >
    <Card border noShadow>
      <Stack space="small">
        <Stack alignItems="center" flexWrap="wrap" horizontal justifyContent="spaceBetween" space="small">
          <Heading level={2}>Cases</Heading>
          <Button width="auto">Create new case</Button>
        </Stack>
        <CasesTable />
      </Stack>
    </Card>
  </AppPage>
);
