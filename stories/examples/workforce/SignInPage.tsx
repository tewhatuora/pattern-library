import {
  Box,
  Button,
  Card,
  Column,
  Container,
  Heading,
  Logo,
  PageSection,
  Row,
  Stack,
  Text,
  TextLink,
} from '../../../packages/lib/src/components';

/**
 * Sign-in page (PT-2): a centred card on the page background with the Health New Zealand logo, the app name and a
 * single sign-on button. No header navigation or footer.
 */
export const SignInPage = () => (
  <PageSection as="main" display="flex" fillHeight flexDirection="column" justifyContent="center" paddingY="xlarge">
    <Container contentWidth="wide">
      <Row>
        <Column center columns={4} mobile={12} tablet={8}>
          <Card border noShadow>
            <Stack space="small">
              <Box display="flex" justifyContent="center">
                <Logo size="small" />
              </Box>
              <Heading align="center" as="h1" level={2}>
                Sign in
              </Heading>
              <Text align="center" size="small">
                Children’s Worker Safety Check for Contingent (Non-Payrolled) Workers
              </Text>
              <Button>Sign in with your Health NZ account</Button>
              <Text align="center" size="xsmall">
                Need access or help signing in?{' '}
                <TextLink size="xsmall" to="#contact-support">
                  Contact support
                </TextLink>
              </Text>
            </Stack>
          </Card>
        </Column>
      </Row>
    </Container>
  </PageSection>
);
