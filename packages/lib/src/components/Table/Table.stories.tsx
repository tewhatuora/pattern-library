import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Heading } from '../Heading/Heading';
import { Loader } from '../Loader/Loader';
import { Pagination } from '../Pagination/Pagination';
import { ScreenReadersOnly } from '../ScreenReadersOnly/ScreenReadersOnly';
import { Text } from '../Text/Text';
import { TextLink } from '../TextLink/TextLink';
import { Table } from './Table';
import { TableSortDirection } from './HeaderCell';

import Docs from './Table.docs.mdx';
import DocsPage from '../../../utils/DocsPage';
import { Variant, VariantSections, Variants } from '../../../../../stories/components';

export default {
  title: 'Transactional Components/Table',
  component: Table.Root,
  subcomponents: {
    Root: Table.Root,
    Caption: Table.Caption,
    Head: Table.Head,
    Body: Table.Body,
    Row: Table.Row,
    HeaderCell: Table.HeaderCell,
    Cell: Table.Cell,
    Message: Table.Message,
  },
  argTypes: {
    label: { control: { type: 'text' } },
    className: { control: false },
    children: { control: false },
  },
  args: {
    label: 'Appointments',
  },
  parameters: {
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
};

const appointments = [
  { name: 'Aroha Ngata', clinic: 'Greenlane', date: '14 Dec 2026' },
  { name: 'Sam Smith', clinic: 'Rotorua', date: '29 Nov 2026' },
  { name: 'Mere Williams', clinic: 'Dunedin', date: '12 Nov 2026' },
];

export const Default = (args: { label: string }) => (
  <Table.Root label={args.label}>
    <Table.Caption visuallyHidden>Upcoming appointments</Table.Caption>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Name</Table.HeaderCell>
        <Table.HeaderCell>Clinic</Table.HeaderCell>
        <Table.HeaderCell>Date</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      {appointments.map((row) => (
        <Table.Row key={row.name}>
          <Table.Cell rowHeader>{row.name}</Table.Cell>
          <Table.Cell>{row.clinic}</Table.Cell>
          <Table.Cell>{row.date}</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table.Root>
);

// Sorts its own data so the sort buttons can be clicked through. In a real app the data would come sorted.
const SortableExample = () => {
  const [sort, setSort] = useState<{ column: 'name' | 'clinic'; direction: Exclude<TableSortDirection, 'none'> }>({
    column: 'name',
    direction: 'ascending',
  });
  const rows = [...appointments].sort(
    (a, b) => a[sort.column].localeCompare(b[sort.column]) * (sort.direction === 'ascending' ? 1 : -1),
  );
  const directionOf = (column: 'name' | 'clinic'): TableSortDirection =>
    sort.column === column ? sort.direction : 'none';
  const toggle = (column: 'name' | 'clinic') =>
    setSort({ column, direction: directionOf(column) === 'ascending' ? 'descending' : 'ascending' });

  return (
    <Table.Root label="Appointments, sortable">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell sort={directionOf('name')} onSort={() => toggle('name')}>
            Name
          </Table.HeaderCell>
          <Table.HeaderCell sort={directionOf('clinic')} onSort={() => toggle('clinic')}>
            Clinic
          </Table.HeaderCell>
          <Table.HeaderCell>Date</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.Cell rowHeader>{row.name}</Table.Cell>
            <Table.Cell>{row.clinic}</Table.Cell>
            <Table.Cell>{row.date}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export const Overview = () => (
  <VariantSections>
    <Variants minWidth="100%" title="Plain">
      <Variant label="Table.Root, Head, Body, Row, HeaderCell, Cell. The first cell is the row heading (rowHeader).">
        <Default label="Appointments" />
      </Variant>
    </Variants>
    <Variants minWidth="100%" title="Sortable columns">
      <Variant label="sort and onSort on a HeaderCell. Columns that can't be sorted have neither. Click a heading.">
        <SortableExample />
      </Variant>
    </Variants>
    <Variants minWidth="100%" title="Right-aligned numbers">
      <Variant label='align="end" on the header cell and its cells'>
        <Table.Root label="Waiting times">
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell>Clinic</Table.HeaderCell>
              <Table.HeaderCell align="end">Waiting</Table.HeaderCell>
              <Table.HeaderCell align="end">Average days</Table.HeaderCell>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            <Table.Row>
              <Table.Cell rowHeader>Greenlane</Table.Cell>
              <Table.Cell align="end">1,204</Table.Cell>
              <Table.Cell align="end">36</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell rowHeader>Rotorua</Table.Cell>
              <Table.Cell align="end">98</Table.Cell>
              <Table.Cell align="end">12</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Variant>
    </Variants>
  </VariantSections>
);
Overview.parameters = { controls: { disable: true } };

/** Activating a sortable heading flips its order and leaves the other sortable column unsorted */
export const Sorting = () => <SortableExample />;
Sorting.parameters = { controls: { disable: true } };
Sorting.play = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const canvas = within(canvasElement);
  const [name, clinic] = canvas.getAllByRole('columnheader');

  await expect(name).toHaveAttribute('aria-sort', 'ascending');
  await expect(clinic).toHaveAttribute('aria-sort', 'none');

  await userEvent.click(within(name).getByRole('button'));
  await expect(name).toHaveAttribute('aria-sort', 'descending');
  await expect(canvas.getAllByRole('rowheader')[0]).toHaveTextContent('Sam Smith');

  await userEvent.click(within(clinic).getByRole('button'));
  await expect(clinic).toHaveAttribute('aria-sort', 'ascending');
  await expect(name).toHaveAttribute('aria-sort', 'none');
};

type CaseRow = {
  worker: string;
  reference: string;
  status: string;
  statusVariant: 'positive' | 'info' | 'neutral' | 'caution' | 'critical';
  compliance: string;
  complianceVariant: 'positive' | 'info' | 'neutral' | 'caution' | 'critical';
  due: string;
  overdue?: boolean;
  updated: string;
};

const cases: CaseRow[] = [
  {
    worker: 'John Jimbo',
    reference: 'CWSC-26-0012',
    status: 'Approved',
    statusVariant: 'positive',
    compliance: 'Compliant',
    complianceVariant: 'positive',
    due: '—',
    updated: '46 days ago',
  },
  {
    worker: 'Sam Smith Smithereen',
    reference: 'CWSC-26-0072',
    status: 'Closed',
    statusVariant: 'neutral',
    compliance: 'Not compliant',
    complianceVariant: 'critical',
    due: '—',
    updated: '5 days ago',
  },
  {
    worker: 'af af',
    reference: 'CWSC-26-0070',
    status: 'Draft',
    statusVariant: 'neutral',
    compliance: 'Pending',
    complianceVariant: 'info',
    due: '14 Dec 2026',
    updated: '6 days ago',
  },
  {
    worker: 'Fred Whakaaturanga',
    reference: 'CWSC-26-0052',
    status: 'Submitted to police',
    statusVariant: 'info',
    compliance: 'Pending',
    complianceVariant: 'info',
    due: '29 Nov 2026',
    overdue: true,
    updated: '14 days ago',
  },
  {
    worker: 'a b',
    reference: 'CWSC-26-0002',
    status: 'More information required',
    statusVariant: 'caution',
    compliance: 'Pending',
    complianceVariant: 'info',
    due: '27 Oct 2026',
    overdue: true,
    updated: '49 days ago',
  },
];

type CaseColumn = 'worker' | 'status';

// Sorts its own rows when `sortable`, so the sort buttons can be clicked through
const CasesTable = ({ rows, sortable }: { rows: CaseRow[]; sortable?: boolean }) => {
  const [sort, setSort] = useState<{ column: CaseColumn; direction: 'ascending' | 'descending' }>({
    column: 'worker',
    direction: 'ascending',
  });
  const sorted = sortable
    ? [...rows].sort((a, b) => a[sort.column].localeCompare(b[sort.column]) * (sort.direction === 'ascending' ? 1 : -1))
    : rows;
  const sortProps = (column: CaseColumn) =>
    sortable
      ? {
          sort: (sort.column === column ? sort.direction : 'none') as TableSortDirection,
          onSort: () =>
            setSort({
              column,
              direction: sort.column === column && sort.direction === 'ascending' ? 'descending' : 'ascending',
            }),
        }
      : {};

  return (
    <Table.Root label="Cases">
      <Table.Caption>
        Safety check records you may see, ordered by renewal date and then by most recently updated.
      </Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell {...sortProps('worker')}>Worker and case</Table.HeaderCell>
          <Table.HeaderCell {...sortProps('status')}>Workflow status</Table.HeaderCell>
          <Table.HeaderCell>Compliance</Table.HeaderCell>
          <Table.HeaderCell>Due</Table.HeaderCell>
          <Table.HeaderCell>Updated</Table.HeaderCell>
          <Table.HeaderCell>
            <ScreenReadersOnly>Action</ScreenReadersOnly>
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {sorted.map((row) => (
          <Table.Row key={row.reference}>
            <Table.Cell rowHeader>
              <TextLink to="#">{row.worker}</TextLink>
              <Text color="neutral75" size="small">
                {row.reference}
              </Text>
            </Table.Cell>
            <Table.Cell>
              <Badge variant={row.statusVariant}>{row.status}</Badge>
            </Table.Cell>
            <Table.Cell>
              <Badge variant={row.complianceVariant}>{row.compliance}</Badge>
            </Table.Cell>
            <Table.Cell>
              {row.due}
              {row.overdue && <Text size="small">(overdue)</Text>}
            </Table.Cell>
            <Table.Cell>{row.updated}</Table.Cell>
            <Table.Cell align="end">
              <Button size="small" variant="secondary" width="auto">
                Open
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

/** The cases table from the workforce dashboard design: links with a reference line, badges that wrap, small row buttons */
export const Cases = () => (
  <Card border noShadow>
    <Heading level="2">Cases</Heading>
    <CasesTable rows={cases} sortable />
  </Card>
);
Cases.parameters = { controls: { disable: true } };

export const Empty = () => (
  <Table.Root label="Cases, no results">
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Worker and case</Table.HeaderCell>
        <Table.HeaderCell>Workflow status</Table.HeaderCell>
        <Table.HeaderCell>Updated</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Message colSpan={3}>No safety checks match your search.</Table.Message>
    </Table.Body>
  </Table.Root>
);
Empty.parameters = { controls: { disable: true } };

export const Loading = () => (
  <Table.Root label="Cases, loading">
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Worker and case</Table.HeaderCell>
        <Table.HeaderCell>Workflow status</Table.HeaderCell>
        <Table.HeaderCell>Updated</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Message colSpan={3}>
        <Loader message="Loading cases" />
      </Table.Message>
    </Table.Body>
  </Table.Root>
);
Loading.parameters = { controls: { disable: true } };

/** At 200% zoom a wide table has about 640px. It scrolls inside its own box and the page stays put. */
export const NarrowScroll = () => (
  <div style={{ maxWidth: '360px' }}>
    <CasesTable rows={cases} />
  </div>
);
NarrowScroll.parameters = { controls: { disable: true } };

export const WithPagination = () => {
  const [page, setPage] = useState(1);
  return (
    <VariantSections>
      <Default label="Appointments" />
      <Pagination current={page} pages={5} onChange={setPage} />
    </VariantSections>
  );
};
WithPagination.parameters = { controls: { disable: true } };
