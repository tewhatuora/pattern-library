import { ReactNode } from 'react';

import {
  ActivityTimeline,
  Alert,
  AnchorLink,
  Badge,
  Breadcrumbs,
  Card,
  Column,
  ContentsList,
  Divider,
  Heading,
  Row,
  Stack,
  StepTracker,
  SummaryList,
  Text,
  TextLink,
} from '../../packages/lib/src/components';

import { AppPage } from './AppPage';

const sections = [
  { id: 'case-summary', label: 'Case summary' },
  { id: 'key-dates', label: 'Key dates' },
  { id: 'person-details', label: 'Person details' },
  { id: 'role-and-placement', label: 'Role and placement' },
  { id: 'assessment-details', label: 'Assessment details' },
  { id: 'documents', label: 'Documents' },
  { id: 'notes', label: 'Notes and communications' },
];

const sectionTitle = (id: string) => sections.find((section) => section.id === id)?.label ?? id;

const SectionCard = ({ id, children }: { id: string; children: ReactNode }) => (
  <Card border noShadow>
    <Stack space="small">
      <Heading as="h2" id={id} level={3}>
        {sectionTitle(id)}
      </Heading>
      {children}
    </Stack>
  </Card>
);

const Pairs = ({ pairs }: { pairs: [string, string][] }) => (
  <SummaryList.Root>
    {pairs.map(([label, value]) => (
      <SummaryList.Item key={label} label={label}>
        {value}
      </SummaryList.Item>
    ))}
  </SummaryList.Root>
);

const stages = ['Request submitted', 'Team review', 'External check', 'Decision', 'Outcome'];

const activity = [
  { title: 'Decision recorded', status: 'Approved', date: '23 Oct 2026, 11:53 am', dateTime: '2026-10-23T11:53' },
  {
    title: 'External check result recorded',
    status: 'Result received',
    date: '23 Oct 2026, 11:53 am',
    dateTime: '2026-10-23T11:53',
  },
  {
    title: 'External check requested',
    status: 'Awaiting external result',
    date: '23 Oct 2026, 11:52 am',
    dateTime: '2026-10-23T11:52',
  },
  { title: 'Request submitted', status: 'Submitted', date: '23 Oct 2026, 11:50 am', dateTime: '2026-10-23T11:50' },
];

/**
 * Detail page (PT-4): a title card with status badges and a message, then a main column of summary-list cards and a
 * side column with the contents list, the next action with its stages, and the activity timeline. The columns stack
 * below 1024px.
 */
export const DetailPage = () => (
  <AppPage
    breadcrumbs={
      <Breadcrumbs>
        <AnchorLink noIcon to="#home">
          Home
        </AnchorLink>
        <AnchorLink noIcon to="#cases">
          Cases
        </AnchorLink>
        <Text>CASE-0012</Text>
      </Breadcrumbs>
    }
    current="Cases"
  >
    <Card border noShadow>
      <Stack space="small">
        <Heading level={1}>Case CASE-0012</Heading>
        <Text size="small">Test Person A · Community health</Text>
        <Stack flexWrap="wrap" horizontal space="xsmall">
          <Badge variant="positive">Approved</Badge>
          <Badge variant="positive">Outcome: Met</Badge>
          <Badge variant="neutral">New</Badge>
        </Stack>
        <Alert title="Case complete" variant="positive">
          No further action is needed. The decision expires on 22 Oct 2029.
        </Alert>
      </Stack>
    </Card>

    <Row gutter="medium">
      <Column columns={8} mobile={12} tablet={12}>
        <Stack space="medium">
          <SectionCard id="case-summary">
            <Pairs
              pairs={[
                ['Required action', 'No action required'],
                ['Responsible', 'No one'],
                ['Due', '—'],
                ['Assigned team member', 'Unassigned'],
                ['Case reference', 'CASE-0012'],
                ['Case type', 'New'],
                ['Status', 'Approved'],
                ['Outcome', 'Met'],
                ['Renewal status', 'Not due'],
                ['Person status', 'Active'],
                ['Submission source', 'Manager self-service'],
                ['Created', '23 Oct 2026, 11:50 am'],
                ['Last updated', '23 Oct 2026, 11:53 am'],
                ['Core or non-core', 'Core'],
              ]}
            />
          </SectionCard>
          <SectionCard id="key-dates">
            <Pairs
              pairs={[
                ['Submitted for external check', '—'],
                ['External check completed', '—'],
                ['Decision expiry', '22 Oct 2029'],
                ['Renewal window opens', '24 Jul 2029'],
              ]}
            />
          </SectionCard>
          <SectionCard id="person-details">
            <Pairs
              pairs={[
                ['Name', 'Test Person A'],
                ['Other names', '—'],
                ['Unique identifier', '—'],
              ]}
            />
          </SectionCard>
          <SectionCard id="role-and-placement">
            <Pairs
              pairs={[
                ['Position title', 'Team member'],
                ['District', 'Waikato'],
                ['Region', 'Te Manawa Taki'],
                ['Business unit', 'Business unit name'],
                ['Service', 'Community health'],
                ['Manager', 'Test Manager'],
              ]}
            />
          </SectionCard>
          <SectionCard id="assessment-details">
            <Pairs
              pairs={[
                ['Assessment type', 'Standard'],
                ['Result', 'Meets requirements'],
                ['Decision', 'Approved'],
                ['Decision date', '23 Oct 2026'],
              ]}
            />
          </SectionCard>
          <SectionCard id="documents">
            <Stack space="xsmall">
              <TextLink size="small" to="#document-1">
                Consent form (PDF, 120 KB)
              </TextLink>
              <TextLink size="small" to="#document-2">
                Proof of identity (PDF, 340 KB)
              </TextLink>
            </Stack>
          </SectionCard>
          <SectionCard id="notes">
            <Text size="small">No notes yet.</Text>
          </SectionCard>
        </Stack>
      </Column>

      <Column columns={4} mobile={12} tablet={12}>
        <Stack space="medium">
          <Card border noShadow>
            <ContentsList items={sections.map((section) => ({ label: section.label, href: `#${section.id}` }))} />
          </Card>
          <Card border noShadow>
            <Stack space="small">
              <Heading as="h2" level={3}>
                Next action
              </Heading>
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
          <Card border noShadow>
            <Stack space="small">
              <Heading as="h2" level={3}>
                Activity timeline
              </Heading>
              <ActivityTimeline.Root>
                {activity.map((event) => (
                  <ActivityTimeline.Item
                    byline="By review.team@example.com (Review Team)"
                    key={event.title}
                    {...event}
                  />
                ))}
              </ActivityTimeline.Root>
            </Stack>
          </Card>
        </Stack>
      </Column>
    </Row>
  </AppPage>
);
