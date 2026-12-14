import type { JSX } from 'react';
import { Children, ElementType, PropsWithChildren, ReactNode, useMemo } from 'react';

import { clsx } from 'clsx';

import { ContrastVariant } from '@/src/types';

import { Box } from '../Box/Box';
import { Divider } from '../Divider/Divider';
import { Stack } from '../Stack/Stack';
import { Text } from '../Text/Text';

import { Icon } from '../Icon/Icon';
import { IconType } from '../Icon/icons';

import NZGovtLogo from './nz-govt-logo.svg?component';
// import TeWhatuOraLogoLight from '../../assets/te-whatu-ora-logo-light.svg?component';
// import TeWhatuOraLogoDark from '../../assets/te-whatu-ora-logo-dark.svg?component';

import { ShieldedSite } from './ShieldedSite';
import { Logo } from '../Logo/Logo';

import * as containerStyles from '../Container/Container.css';
import * as styles from './Footer.css';
import { Navigation } from '../Navigation/Navigation';
import { MenuListProps } from '../Navigation/MenuList';
import { NavigationItemProps } from '../Navigation/Item';

const FooterStyles = styles;

type ImprintItem = {
  text: string;
  href?: string;
  /** A React component to render, e.g. a react-router-dom `<Link />`. It gets `className` and `children` but not `href`, so it must link to its own destination */
  component?: ElementType<{ className?: string; children?: ReactNode }>;
};

/* -------------------------------------------------------------------------------------------------
 * Footer
 * -----------------------------------------------------------------------------------------------*/

const FOOTER_NAME = 'Footer';

type FooterProps = {
  /** Social links as `{ network: url }`. Only the networks you pass are shown, always in the order Facebook, Twitter, Instagram, LinkedIn, TikTok. */
  socialLinkHrefs?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    tiktok?: string;
  };
  /** Small print links such as Privacy and Copyright, shown in reverse order of the array. Plain text if there is no `href` or `component`. Maximum 7, otherwise it throws. */
  imprintItems?: ImprintItem[];
  /** Copyright or legal line shown with the imprint items. */
  legalCopy?: string;
  /**
   * Colour scheme: `'dark'` for a dark footer with light text. Choose to match the page.
   * @default 'light'
   */
  variant?: ContrastVariant;
  /**
   * `compact`: a short footer for staff (workforce) apps, with the Health New Zealand logo on the left, the
   * NZ Government logo on the right, a divider and the legal copy and imprint links. Social links, navigation lists
   * and the shielded-site button aren't shown.
   * @default 'standard'
   */
  layout?: 'standard' | 'compact';
  /** With `layout="compact"`, line the content up with a `Container` of the same `contentWidth`. */
  contentWidth?: keyof typeof containerStyles.contentWidth;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
};

/**
 * Site footer with the NZ Government logo, optional social links, columns of navigation links and the imprint.
 * Children are up to 5 `Footer.List` components (it throws above 5), each holding `Footer.ListItem` links.
 *
 * @example
 * <Footer.Root
 *   imprintItems={[{ text: 'Privacy policy', href: '/privacy' }]}
 *   legalCopy="Crown copyright"
 *   socialLinkHrefs={{ facebook: 'https://facebook.com/example' }}
 * >
 *   <Footer.List heading="Services">
 *     <Footer.ListItem href="/clinics" label="Find a clinic" />
 *     <Footer.ListItem href="/contact" label="Contact us" />
 *   </Footer.List>
 * </Footer.Root>
 */
const Footer = ({
  socialLinkHrefs,
  imprintItems,
  legalCopy,
  variant,
  layout = 'standard',
  contentWidth,
  className,
  children,
}: PropsWithChildren<FooterProps>) => {
  if (layout === 'compact') {
    return (
      <CompactFooter
        className={className}
        contentWidth={contentWidth}
        imprintItems={imprintItems}
        legalCopy={legalCopy}
        variant={variant}
      />
    );
  }

  return (
    <StandardFooter
      className={className}
      imprintItems={imprintItems}
      legalCopy={legalCopy}
      socialLinkHrefs={socialLinkHrefs}
      variant={variant}
    >
      {children}
    </StandardFooter>
  );
};

/** Short footer for staff apps: two logos, a divider, then the legal copy and imprint links. */
const CompactFooter = ({
  imprintItems,
  legalCopy,
  variant = 'light',
  contentWidth,
  className,
}: Pick<FooterProps, 'imprintItems' | 'legalCopy' | 'variant' | 'contentWidth' | 'className'>) => {
  if (imprintItems && imprintItems.length > 7) {
    throw new Error('There can only be up to 7 imprint items as props of `Footer`.');
  }

  return (
    <Box as="footer" className={clsx(styles.footer({ variant }), className)}>
      <div className={clsx(styles.compactInner, contentWidth && containerStyles.contentWidth[contentWidth])}>
        <Stack space="small">
          <Box alignItems="center" display="flex" flexWrap="wrap" justifyContent="spaceBetween">
            <Logo size="small" variant={variant} />
            <Box className={clsx(styles.compactGovtLogo, styles.govtLogoColor[variant])}>
              {/* @ts-expect-error `focusable` and `role` aren't in the SVG component's props, but they reach the svg */}
              <NZGovtLogo focusable={false} role="img" />
            </Box>
          </Box>
          <Divider variant={variant} />
          <Box className={styles.compactImprint}>
            {!!legalCopy && (
              <Text size="xsmall" weight="regular">
                {legalCopy}
              </Text>
            )}
            {(imprintItems ?? []).map(({ text, href, component: ImprintComponent }) => (
              <Text key={text} size="xsmall" weight="regular">
                {ImprintComponent ? (
                  <ImprintComponent className={styles.imprintLink}>{text}</ImprintComponent>
                ) : href ? (
                  <a className={styles.imprintLink} href={href}>
                    {text}
                  </a>
                ) : (
                  text
                )}
              </Text>
            ))}
          </Box>
        </Stack>
      </div>
    </Box>
  );
};

const StandardFooter = ({
  socialLinkHrefs,
  imprintItems,
  legalCopy,
  variant,
  className,
  children,
}: PropsWithChildren<Omit<FooterProps, 'layout' | 'contentWidth'>>) => {
  const numChildren = Children.count(children);

  if (numChildren > 5) {
    throw new Error('There can only be up to 5 `Navigation` components as children of `Footer`.');
  }

  if (imprintItems && imprintItems.length > 7) {
    throw new Error('There can only be up to 7 imprint items as props of `Footer`.');
  }

  // const TeWhatuOraLogo = variant === 'dark' ? TeWhatuOraLogoLight : TeWhatuOraLogoDark;

  const socialLinks = useMemo(
    () =>
      !!socialLinkHrefs && (
        <Box display="flex" flexDirection="row">
          {Object.entries(socialLinkHrefs)
            .map(([key, value]) => (
              <Box aria-label={key} as="a" className={styles.socialIcon} href={value} key={key}>
                <Icon className={styles.socialIcons[variant ?? 'light']} icon={key as IconType} variant="socialIcons" />
              </Box>
            ))
            .sort(byDesignOrder)}
        </Box>
      ),
    [socialLinkHrefs, variant],
  );

  const imprintItemsElements = useMemo(
    () =>
      legalCopy || !!imprintItems ? (
        <Box className={styles.imprintItems}>
          {legalCopy ? (
            <Box className={clsx(styles.imprintItem, styles.legalCopy, styles.imprintChildVariant({ variant }))}>
              <Text size="small" weight="regular">
                {legalCopy}
              </Text>
            </Box>
          ) : null}
          {[...(imprintItems ?? [])].reverse().map(({ text, href, component: ImprintComponent }) => {
            let result;

            if (ImprintComponent) {
              result = (
                <Text size="small" weight="regular">
                  <ImprintComponent className={clsx(styles.imprintLink, styles.imprintChildVariant({ variant }))}>
                    {text}
                  </ImprintComponent>
                </Text>
              );
            } else if (href) {
              result = (
                <Box as="a" className={clsx(styles.imprintLink, styles.imprintChildVariant({ variant }))} href={href}>
                  <Text size="small" weight="regular">
                    {text}
                  </Text>
                </Box>
              );
            } else {
              result = (
                <Text size="small" weight="regular">
                  {text}
                </Text>
              );
            }

            return (
              <Box className={clsx(styles.imprintItem, styles.imprintChildVariant({ variant }))} key={text}>
                {result}
              </Box>
            );
          })}
          <ShieldedSite />
        </Box>
      ) : null,
    [imprintItems, legalCopy, variant],
  );

  return (
    <Box as="footer" className={clsx(styles.footer({ variant }), className)}>
      <div className={variant === 'dark' ? styles.footerDarkGradient : ''}>
        <div className={styles.footerInner}>
          <Stack space="xxlarge">
            {/* First row */}
            <Box alignItems="center" display="flex" flexWrap="wrap" justifyContent="spaceBetween" marginBottom="xsmall">
              <Box className={clsx(styles.govtLogoWrapper, styles.govtLogoColor[variant ?? 'light'])}>
                {/* @ts-expect-error There is an error saying that the `focusable` & `role` props do not exist, but they do as it just gets applied to an svg element */}
                <NZGovtLogo focusable={false} role="img" />
              </Box>
              <Box>{socialLinks}</Box>
            </Box>

            {/* Second row */}
            {numChildren > 0 && (
              <Box className={styles.secondRow}>
                <Box className={clsx(styles.secondRowNavigationWrapper, styles.secondRowChild)}>
                  {Children.map(children, (child) => (
                    // Div keeps MenuItems contained because they return 2 elements, not one
                    <div className={clsx(styles.secondRowNavigationChild, { [styles.lessSpace]: numChildren >= 5 })}>
                      {child}
                    </div>
                  ))}
                </Box>
              </Box>
            )}

            {/* Third row */}
            <Stack space="medium">
              <Divider variant={variant ?? 'light'} />
              <Box className={styles.socialAndImprintWrapper}>
                <Box className={styles.socialAndImprintChild}>{imprintItemsElements}</Box>
              </Box>
            </Stack>
          </Stack>
        </div>
      </div>
    </Box>
  );
};

Footer.displayName = FOOTER_NAME;
/* -------------------------------------------------------------------------------------------------
 * FooterList
 * -----------------------------------------------------------------------------------------------*/

const FOOTER_LIST_NAME = 'FooterList';

type FooterListProps = PropsWithChildren<MenuListProps>;

/** A titled column of links in the footer. Takes `heading` and `Footer.ListItem` children. */
const FooterList = (props: FooterListProps) => {
  return <Navigation.MenuList {...props} />;
};

FooterList.displayName = FOOTER_LIST_NAME;

/* -------------------------------------------------------------------------------------------------
 * FooterListItem
 * -----------------------------------------------------------------------------------------------*/

const FOOTER_LIST_ITEM_NAME = 'FooterListItem';

type FooterListItemProps = PropsWithChildren<NavigationItemProps>;

/** A link in a `Footer.List`. Takes the same props as `Navigation.Item`, such as `href` and `label`. */
const FooterListItem = (props: FooterListItemProps) => {
  return <Navigation.Item subNav {...props} />;
};

FooterListItem.displayName = FOOTER_LIST_ITEM_NAME;

function byDesignOrder(a: JSX.Element, b: JSX.Element) {
  const socialLinksOrder = ['facebook', 'twitter', 'instagram', 'linkedin', 'tiktok'];

  return (
    socialLinksOrder.findIndex((v) => v === a.key?.toString()) -
    socialLinksOrder.findIndex((v) => v === b.key?.toString())
  );
}

const Root = Footer;
const List = FooterList;
const ListItem = FooterListItem;

export { FooterStyles, Footer, FooterList, FooterListItem, Root, List, ListItem };
export type { FooterProps, FooterListProps, FooterListItemProps };
