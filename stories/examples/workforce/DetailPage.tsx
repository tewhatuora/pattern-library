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
} from '../../../packages/lib/src/components';

import { WorkforcePage } from './WorkforcePage';

const sections = [
  { id: 'case-summary', label: 'Case summary' },
  { id: 'key-dates', label: 'Key dates' },
  { id: 'worker-details', label: 'Worker details' },
  { id: 'role-and-placement', label: 'Role and placement' },
  { id: 'safety-check-details', label: 'Safety check details' },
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

const stages = ['Request submitted', 'Central team review', 'Submitted to Police', 'Result and decision', 'Outcome'];

const activity = [
  { title: 'Clearance confirmed', status: 'Approved', date: '23 Oct 2026, 11:53 am', dateTime: '2026-10-23T11:53' },
  {
    title: 'Police result recorded',
    status: 'Clear result',
    date: '23 Oct 2026, 11:53 am',
    dateTime: '2026-10-23T11:53',
  },
  {
    title: 'Police submission recorded',
    status: 'Submitted to police',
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
  <WorkforcePage
    breadcrumbs={
      <Breadcrumbs>
        <AnchorLink noIcon to="#home">
          Home
        </AnchorLink>
        <AnchorLink noIcon to="#cases">
          Cases
        </AnchorLink>
        <Text>CWSC-26-0012</Text>
      </Breadcrumbs>
    }
    current="Cases"
  >
    <Card border noShadow>
      <Stack space="small">
        <Heading level={1}>Case CWSC-26-0012</Heading>
        <Text size="small">John Jimbo · Midwives (including LMCs)</Text>
        <Stack flexWrap="wrap" horizontal space="xsmall">
          <Badge variant="positive">Approved</Badge>
          <Badge variant="positive">Compliance: Compliant</Badge>
          <Badge variant="neutral">New</Badge>
        </Stack>
        <Alert title="Safety check complete" variant="positive">
          You can proceed with onboarding. The check expires on 22 Oct 2029.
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
                ['Case reference', 'CWSC-26-0012'],
                ['Case type', 'New'],
                ['Workflow status', 'Approved'],
                ['Compliance status', 'Compliant'],
                ['Renewal status', 'Not due'],
                ['Worker status', 'Active'],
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
                ['Submitted to NZ Police', '—'],
                ['Police processed date', '—'],
                ['Safety check expiry', '22 Oct 2029'],
                ['Renewal window opens', '24 Jul 2029'],
              ]}
            />
          </SectionCard>
          <SectionCard id="worker-details">
            <Pairs
              pairs={[
                ['Worker name', 'John Jimbo'],
                ['Other names', '—'],
                ['Unique identifier', '—'],
              ]}
            />
          </SectionCard>
          <SectionCard id="role-and-placement">
            <Pairs
              pairs={[
                ['Position title', 'Midwife'],
                ['District', 'Waikato'],
                ['Region', 'Te Manawa Taki'],
                ['Business unit', 'Women’s health'],
                ['Service', 'Midwives (including LMCs)'],
                ['Manager', 'Aroha Ngata'],
              ]}
            />
          </SectionCard>
          <SectionCard id="safety-check-details">
            <Pairs
              pairs={[
                ['Check type', 'Police vet'],
                ['Result', 'Clear'],
                ['Decision', 'Approved'],
                ['Decision date', '23 Oct 2026'],
              ]}
            />
          </SectionCard>
          <SectionCard id="documents">
            <Stack space="xsmall">
              <TextLink size="small" to="#document-1">
                Police vetting consent form (PDF, 120 KB)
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
                    byline="By central.team@tewhatuora.govt.nz (Central Safety Check Team)"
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
  </WorkforcePage>
);
