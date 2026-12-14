import { ReactNode, useState } from 'react';

import {
  AnchorLink,
  Box,
  Button,
  Container,
  Divider,
  Footer,
  Header,
  PageSection,
  Stack,
  Text,
} from '../../../packages/lib/src/components';

type Page = 'Dashboard' | 'Cases';

const navItems: { label: Page; href: string }[] = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Cases', href: '#cases' },
];

const utilityLinks = [
  { label: 'Knowledge hub', href: '#knowledge-hub' },
  { label: 'Contact support', href: '#contact-support' },
];

const account = { name: 'Rosie', role: 'Hiring Manager Admin' };

const MENU_ID = 'workforce-menu';

export type WorkforcePageProps = {
  /** Page highlighted in the main navigation. */
  current?: Page;
  /**
   * Width of the content: `wide` (1440px) for dashboards and detail pages, `narrow` (1024px) for forms.
   * @default 'wide'
   */
  contentWidth?: 'wide' | 'narrow';
  /** Content of an optional white band under the header, e.g. a greeting with stat tiles, or a step tracker. */
  band?: ReactNode;
  /** Breadcrumbs, shown at the top of the grey page area. */
  breadcrumbs?: ReactNode;
  children: ReactNode;
};

/**
 * Base page for workforce apps (PT-1): header with utility links, app name, navigation and account; an optional
 * white band; the grey page with breadcrumbs and content up to 1440px (or 1024px for forms); and the compact footer.
 * Below 1024px the navigation and account move into the menu panel.
 */
export const WorkforcePage = ({ current, contentWidth = 'wide', band, breadcrumbs, children }: WorkforcePageProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Box display="flex" flexDirection="column">
      <Header.Root variant="dark">
        <Header.Utility contentWidth="wide">
          {utilityLinks.map((link) => (
            <Header.UtilityLink href={link.href} key={link.label}>
              {link.label}
            </Header.UtilityLink>
          ))}
        </Header.Utility>
        <Header.Main contentWidth="wide">
          <Header.Left hasLeftMargin={false} space="medium">
            <Header.TeWhatuOraLogo href="#home" />
            <Header.AppName>Children’s Worker Safety Check</Header.AppName>
            <Header.Nav>
              {navItems.map((item) => (
                <Header.NavItem current={item.label === current} href={item.href} key={item.label}>
                  {item.label}
                </Header.NavItem>
              ))}
            </Header.Nav>
          </Header.Left>
          <Header.Right hasRightMargin={false}>
            <Header.Account name={account.name} role={account.role}>
              <Header.AccountAction onPress={() => {}}>Log out</Header.AccountAction>
            </Header.Account>
          </Header.Right>
          <Header.MenuButton
            aria-controls={MENU_ID}
            open={menuOpen}
            variant="dark"
            onToggle={() => setMenuOpen(!menuOpen)}
          />
        </Header.Main>
      </Header.Root>

      {/* Below 1024px the header hides its navigation and account, so the menu panel repeats them. The utility bar
          stays visible at every width, so its links aren't repeated. */}
      <Box display={menuOpen ? { mobile: 'block', desktop: 'none' } : 'none'} id={MENU_ID}>
        <PageSection paddingY="medium" tone="raised">
          <Container contentWidth="wide">
            <Stack space="small">
              <nav aria-label="Main">
                <Stack space="small">
                  {navItems.map((item) => (
                    <AnchorLink
                      aria-current={item.label === current ? 'page' : undefined}
                      hideUnderline
                      key={item.label}
                      noIcon
                      noVisited
                      to={item.href}
                      weight={item.label === current ? 'bold' : 'linkNormal'}
                    >
                      {item.label}
                    </AnchorLink>
                  ))}
                </Stack>
              </nav>
              <Divider variant="light" />
              <div>
                <Text weight="bold">{account.name}</Text>
                <Text size="small">{account.role}</Text>
              </div>
              <Button size="small" variant="secondary" width="auto">
                Log out
              </Button>
            </Stack>
          </Container>
        </PageSection>
      </Box>

      {band && (
        <PageSection paddingY="large" tone="raised">
          <Container contentWidth={contentWidth}>{band}</Container>
        </PageSection>
      )}

      <PageSection as="main" flexGrow={1} paddingY="large">
        <Container contentWidth={contentWidth}>
          <Stack space="medium">
            {breadcrumbs}
            {children}
          </Stack>
        </Container>
      </PageSection>

      <Footer.Root contentWidth="wide" layout="compact" legalCopy="© Health New Zealand | Te Whatu Ora" />
    </Box>
  );
};
