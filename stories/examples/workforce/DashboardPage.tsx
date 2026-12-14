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
} from '../../../packages/lib/src/components';

import { WorkforcePage } from './WorkforcePage';

type Status = { label: string; variant: NonNullable<BadgeProps['variant']> };

// Status → badge colour, as in the design pictures: done green, closed or draft grey, waiting blue, needs input amber,
// failed red. Keep one mapping per app (PT-8).
const status = {
  approved: { label: 'Approved', variant: 'positive' },
  closed: { label: 'Closed', variant: 'neutral' },
  draft: { label: 'Draft', variant: 'neutral' },
  submittedToPolice: { label: 'Submitted to police', variant: 'info' },
  submitted: { label: 'Submitted', variant: 'info' },
  clearResult: { label: 'Clear result', variant: 'info' },
  moreInformation: { label: 'More information required', variant: 'caution' },
  compliant: { label: 'Compliant', variant: 'positive' },
  notCompliant: { label: 'Not compliant', variant: 'critical' },
  pending: { label: 'Pending', variant: 'info' },
} satisfies Record<string, Status>;

type CaseRow = {
  worker: string;
  reference: string;
  caseType: string;
  workflow: Status;
  compliance: Status;
  requiredAction: string;
  due: string;
  overdue?: boolean;
  assigned: string;
  updated: string;
};

const withCentralTeam = 'None from you. With Central Safety Check Team';

const cases: CaseRow[] = [
  {
    worker: 'John Jimbo',
    reference: 'CWSC-26-0012',
    caseType: 'New',
    workflow: status.approved,
    compliance: status.compliant,
    requiredAction: 'No action required',
    due: '—',
    assigned: '—',
    updated: '46 days ago',
  },
  {
    worker: 'Sam Smith Smithereen',
    reference: 'CWSC-26-0072',
    caseType: 'New',
    workflow: status.closed,
    compliance: status.notCompliant,
    requiredAction: 'No action required',
    due: '—',
    assigned: '—',
    updated: '5 days ago',
  },
  {
    worker: 'af af',
    reference: 'CWSC-26-0070',
    caseType: 'New',
    workflow: status.draft,
    compliance: status.pending,
    requiredAction: 'Complete and submit request',
    due: '14 Dec 2026',
    assigned: '—',
    updated: '6 days ago',
  },
  {
    worker: 'Fred Whakaaturanga',
    reference: 'CWSC-26-0052',
    caseType: 'New',
    workflow: status.submittedToPolice,
    compliance: status.pending,
    requiredAction: withCentralTeam,
    due: '14 Dec 2026',
    assigned: '—',
    updated: '14 days ago',
  },
  {
    worker: 'Test E',
    reference: 'CWSC-26-0062',
    caseType: 'New',
    workflow: status.submitted,
    compliance: status.pending,
    requiredAction: withCentralTeam,
    due: '29 Nov 2026',
    overdue: true,
    assigned: '—',
    updated: '14 days ago',
  },
  {
    worker: 'John Bird',
    reference: 'CWSC-26-0011',
    caseType: 'New',
    workflow: status.clearResult,
    compliance: status.pending,
    requiredAction: withCentralTeam,
    due: '12 Nov 2026',
    overdue: true,
    assigned: '—',
    updated: '29 days ago',
  },
  {
    worker: 'a b',
    reference: 'CWSC-26-0002',
    caseType: 'New',
    workflow: status.moreInformation,
    compliance: status.pending,
    requiredAction: 'Provide requested information',
    due: '27 Oct 2026',
    overdue: true,
    assigned: '—',
    updated: '49 days ago',
  },
];

const tiles = [
  { label: 'Requires your action', value: '17', caption: 'Yours to action', highlight: true },
  { label: 'In progress', value: '9', caption: 'With central team' },
  { label: 'Approaching expiry', value: '0', caption: 'Within 90 days' },
  { label: 'Expired checks', value: '0', caption: 'Renew now' },
];

type SortColumn = 'worker' | 'caseType' | 'workflow';

const sortValue = (row: CaseRow, column: SortColumn) => (column === 'workflow' ? row.workflow.label : row[column]);

const CasesTable = () => {
  const [sort, setSort] = useState<{ column: SortColumn; direction: 'ascending' | 'descending' } | null>(null);

  // In an app the server usually sorts. Without a sort, rows keep the order they came in (renewal date, then updated).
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
      <Table.Caption>
        Safety check records you may see, ordered by renewal date and then by most recently updated.
      </Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell {...sortProps('worker')}>Worker and case</Table.HeaderCell>
          <Table.HeaderCell {...sortProps('caseType')}>Case type</Table.HeaderCell>
          <Table.HeaderCell {...sortProps('workflow')}>Workflow status</Table.HeaderCell>
          <Table.HeaderCell>Compliance</Table.HeaderCell>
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
                {row.worker}
              </TextLink>
              <Text color="neutral75" size="small">
                {row.reference}
              </Text>
            </Table.Cell>
            <Table.Cell>{row.caseType}</Table.Cell>
            <Table.Cell>
              <Badge variant={row.workflow.variant}>{row.workflow.label}</Badge>
            </Table.Cell>
            <Table.Cell>
              <Badge variant={row.compliance.variant}>{row.compliance.label}</Badge>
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
 * Dashboard page (PT-3): a white band with a greeting and stat tiles, then the cases table in a card on the grey page.
 */
export const DashboardPage = () => (
  <WorkforcePage
    band={
      <Stack space="medium">
        <Stack space="small">
          <Heading level={1}>Kia ora, Rosie</Heading>
          <Row>
            <Column columns={8} mobile={12} tablet={12}>
              <Text as="p">
                See the safety check status of workers in the Central, Northern, Te Manawa Taki and Te Waipounamu
                regions. You can start safety checks on behalf of any manager.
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
          <Button width="auto">Create new safety check</Button>
        </Stack>
        <CasesTable />
      </Stack>
    </Card>
  </WorkforcePage>
);
