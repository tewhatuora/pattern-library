import { FormEvent, useState } from 'react';

import {
  AnchorLink,
  Box,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Column,
  Heading,
  InputDropdown,
  InputLabelStyles,
  InputSearch,
  InputText,
  Row,
  Stack,
  StepTracker,
  Text,
} from '../../../packages/lib/src/components';

import { WorkforcePage } from './WorkforcePage';

const districts = [
  { value: 'auckland', label: 'Auckland' },
  { value: 'waikato', label: 'Waikato' },
  { value: 'canterbury', label: 'Canterbury' },
];

const businessUnits = [
  { value: 'womens-health', label: 'Women’s health' },
  { value: 'mental-health', label: 'Mental health and addictions' },
];

// A type-ahead combobox is still to be built (NC-5). Until then the Service field is a dropdown.
const services = [
  { value: 'midwives', label: 'Midwives (including LMCs)' },
  { value: 'community', label: 'Community health' },
  { value: 'cardiology', label: 'Cardiology' },
];

/**
 * Form page (PT-5): the step tracker in a white band, then a card per group of questions in a 1024px column, and the
 * form buttons. Prefilled values the user can't change are read-only fields. Fields are two to a row from 768px.
 */
export const FormPage = () => {
  const [managerNotFound, setManagerNotFound] = useState(false);

  return (
    <WorkforcePage
      band={
        <Row>
          <Column center columns={8} mobile={12} tablet={12}>
            <StepTracker.Root label="Form progress">
              <StepTracker.Step status="current">Details</StepTracker.Step>
              <StepTracker.Step>Documents</StepTracker.Step>
              <StepTracker.Step>Review</StepTracker.Step>
            </StepTracker.Root>
          </Column>
        </Row>
      }
      breadcrumbs={
        <Breadcrumbs>
          <AnchorLink noIcon to="#cases">
            Cases
          </AnchorLink>
          <Text>New safety check</Text>
        </Breadcrumbs>
      }
      contentWidth="narrow"
      current="Cases"
    >
      <Box as="form" onSubmit={(event: FormEvent) => event.preventDefault()}>
        <Stack space="medium">
          <Card border noShadow>
            <Stack space="small">
              <Heading level={1}>Create new safety check</Heading>
              <Text as="p">
                Complete the safety check risk assessment for your individual. You can save a draft and come back at any
                time.
              </Text>
              <Text as="p" size="small">
                Fields marked <span className={InputLabelStyles.requiredMarker}>*</span> are required
              </Text>
            </Stack>
          </Card>

          <Card border noShadow>
            <Stack space="medium">
              <Stack space="xsmall">
                <Heading as="h2" level={3}>
                  Manager details
                </Heading>
                <Text as="p" size="small">
                  Select the manager. Their details are filled in from their staff profile.
                </Text>
              </Stack>
              <InputSearch
                helperText="Search the staff directory by name or email"
                id="manager-name"
                label="Manager name"
                name="managerName"
                required
                showSubmitButton={false}
              />
              <Checkbox
                checked={managerNotFound}
                heading="Manager not found?"
                id="manager-not-found"
                label="The manager isn’t in the staff directory. Enter their details manually."
                name="managerNotFound"
                onCheckedChange={setManagerNotFound}
              />
              <Row gutter="medium">
                <Column columns={6} mobile={12}>
                  <InputText
                    defaultValue="Charge midwife"
                    label="Manager position"
                    name="managerPosition"
                    readOnly={!managerNotFound}
                  />
                </Column>
                <Column columns={6} mobile={12}>
                  <InputText
                    defaultValue="aroha.ngata@tewhatuora.govt.nz"
                    label="Manager email"
                    name="managerEmail"
                    readOnly={!managerNotFound}
                    type="email"
                  />
                </Column>
              </Row>
            </Stack>
          </Card>

          <Card border noShadow>
            <Stack space="medium">
              <Heading as="h2" level={3}>
                Individual’s details
              </Heading>
              <Row gutter="medium">
                <Column columns={6} mobile={12}>
                  <InputText label="First name(s)" name="firstNames" required />
                </Column>
                <Column columns={6} mobile={12}>
                  <InputText label="Last name" name="lastName" required />
                </Column>
              </Row>
              <Row gutter="medium">
                <Column columns={6} mobile={12}>
                  <InputText helperText="Optional" label="Other names or preferred names" name="otherNames" />
                </Column>
                <Column columns={6} mobile={12}>
                  <InputText helperText="Optional" label="Unique identifier" name="uniqueIdentifier" />
                </Column>
              </Row>
              <InputText label="Position title" name="positionTitle" required />
              <Row gutter="medium">
                <Column columns={6} mobile={12}>
                  <InputDropdown
                    id="district"
                    label="District"
                    name="district"
                    options={districts}
                    placeholder="Select an option"
                    required
                  />
                </Column>
                <Column columns={6} mobile={12}>
                  <InputText defaultValue="Te Manawa Taki" label="Region" name="region" readOnly />
                </Column>
              </Row>
              <Row gutter="medium">
                <Column columns={6} mobile={12}>
                  <InputDropdown
                    id="business-unit"
                    label="Business unit"
                    name="businessUnit"
                    options={businessUnits}
                    placeholder="Select an option"
                    required
                  />
                </Column>
                <Column columns={6} mobile={12}>
                  <InputDropdown
                    id="service"
                    label="Service"
                    name="service"
                    options={services}
                    placeholder="Start typing or select an option"
                    required
                  />
                </Column>
              </Row>
            </Stack>
          </Card>

          <Stack alignItems="center" flexWrap="wrap" horizontal justifyContent="flexEnd" space="small">
            <Button variant="plain">Cancel</Button>
            <Button variant="secondary" width="auto">
              Save as draft
            </Button>
            <Button type="submit" width="auto">
              Continue
            </Button>
          </Stack>
        </Stack>
      </Box>
    </WorkforcePage>
  );
};
