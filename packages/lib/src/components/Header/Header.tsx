import { ComponentPropsWithoutRef, ElementType, PropsWithChildren, createContext, forwardRef, useContext } from 'react';
import { clsx } from 'clsx';

import { Box, BoxProps } from '../Box/Box';
import { ButtonRoot, ButtonRootProps } from '../Button/ButtonRoot';
import { Stack, StackProps } from '../Stack/Stack';
import { Icon } from '../Icon/Icon';
import { ScreenReadersOnly } from '../ScreenReadersOnly/ScreenReadersOnly';

import TeWhatuOraLogoLight from '../../assets/te-whatu-ora-logo-light.svg?component';
import TeWhatuOraLogoDark from '../../assets/te-whatu-ora-logo-dark.svg?component';

import type { ContrastVariant, LinkComponentType } from '../../types';
import { useText } from '../../hooks/typography';

import * as helpers from '../../css/helpers.css';
import * as containerStyles from '../Container/Container.css';
import * as styles from './Header.css';

type ContentWidth = keyof typeof containerStyles.contentWidth;

type HeaderContextType = {
  /** Contrast variant for dark/light UI */
  variant: ContrastVariant;
};

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

const useHeader = () => {
  const context = useContext(HeaderContext);

  if (!context) {
    throw new Error('Header components must be used inside of a `Header`.');
  }

  return context;
};

/* -------------------------------------------------------------------------------------------------
 * Header
 * -----------------------------------------------------------------------------------------------*/

const HEADER_NAME = 'Header';

type HeaderProps = {
  /**
   * Colour scheme: `'dark'` for a dark header with light text. Also sets the logo colour.
   * @default 'light'
   */
  variant?: ContrastVariant;
} & ComponentPropsWithoutRef<'header'>;

/**
 * Page header found at the top of all mobile and desktop pages. Fixes on scroll at mobile
 * and breaks to mobile when Navigation does.
 * `variant` is shared with the parts through context, so the logo and menu button follow it.
 * The parts throw if used outside a `Header.Root`.
 *
 * @example
 * <Header.Root variant="light">
 *   <Header.Main>
 *     <Header.Left>
 *       <Header.TeWhatuOraLogo href="/" />
 *     </Header.Left>
 *     <Header.Right>
 *       <Header.MenuButton open={open} variant="light" onToggle={() => setOpen(!open)} />
 *     </Header.Right>
 *   </Header.Main>
 * </Header.Root>
 */
const Header = forwardRef<HTMLDivElement, HeaderProps>(({ variant = 'light', className, ...props }, ref) => {
  return (
    <HeaderContext.Provider value={{ variant }}>
      <header className={clsx(styles.wrapper, className)} {...props} ref={ref} />
    </HeaderContext.Provider>
  );
});

Header.displayName = HEADER_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderMain
 * -----------------------------------------------------------------------------------------------*/

const HEADER_MAIN_NAME = 'HeaderMain';

type HeaderMainProps = {
  /** Line the content up with a `Container` of the same `contentWidth` (`wide` = 1440px, `narrow` = 1024px). */
  contentWidth?: ContentWidth;
} & ComponentPropsWithoutRef<'div'>;

/**
 * Coloured bar that holds the header content. With `contentWidth`, the bar stays full width but its content lines up
 * with a `Container` of the same `contentWidth`.
 */
const HeaderMain = forwardRef<HTMLDivElement, HeaderMainProps>(
  ({ className, contentWidth, children, ...props }, ref) => {
    const { variant } = useHeader();

    if (!contentWidth) {
      return (
        <div className={clsx(styles.header[variant], className)} ref={ref} {...props}>
          {children}
        </div>
      );
    }

    return (
      <div className={clsx(styles.header[variant], styles.mainBounded, className)} ref={ref} {...props}>
        <div className={clsx(containerStyles.contentWidth[contentWidth], styles.mainInner)}>{children}</div>
      </div>
    );
  },
);

HeaderMain.displayName = HEADER_MAIN_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderTeWhatuOraLogo
 * -----------------------------------------------------------------------------------------------*/

const HEADER_TE_WHATU_ORA_LOGO_NAME = 'HeaderTeWhatuOraLogo';

type HeaderTeWhatuOraLogoProps = ComponentPropsWithoutRef<'a'>;

/** Te Whatu Ora logo link, in the colour for the Header's `variant`. Pass `href` for where it links to. */
const HeaderTeWhatuOraLogo = forwardRef<HTMLAnchorElement, HeaderTeWhatuOraLogoProps>(
  ({ className, ...props }, ref) => {
    const { variant } = useHeader();

    const LogoEl = variant === 'light' ? (TeWhatuOraLogoDark as ElementType) : (TeWhatuOraLogoLight as ElementType);

    return (
      <a className={clsx(styles.logo, className)} ref={ref} {...props}>
        <ScreenReadersOnly>Ministry of Health | Manatū Hauora</ScreenReadersOnly>
        <LogoEl />
      </a>
    );
  },
);

HeaderTeWhatuOraLogo.displayName = HEADER_TE_WHATU_ORA_LOGO_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderLeft
 * -----------------------------------------------------------------------------------------------*/

const HEADER_LEFT_NAME = 'HeaderLeft';

type HeaderLeftProps = PropsWithChildren<Partial<StackProps>> & {
  /**
   * Adds the standard left margin. Set to false when the content should touch the edge.
   * @default true
   */
  hasLeftMargin?: boolean;
};

/** Left-aligned group of items, laid out in a row. */
const HeaderLeft = ({ className, hasLeftMargin = true, ...props }: HeaderLeftProps) => {
  return (
    <Stack
      alignItems="center"
      className={clsx(className, { [styles.headerLeftMargin]: hasLeftMargin })}
      horizontal
      space="small"
      {...props}
    />
  );
};

HeaderLeft.displayName = HEADER_LEFT_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderRight
 * -----------------------------------------------------------------------------------------------*/

const HEADER_RIGHT_NAME = 'HeaderRight';

type HeaderRightProps = PropsWithChildren<Partial<StackProps>> & {
  /**
   * Adds the standard right margin. Set to false when the content should touch the edge.
   * @default true
   */
  hasRightMargin?: boolean;
};

/**
 * Right-aligned group of items, laid out in a row. Hidden below the desktop breakpoint, where `Header.MenuButton`
 * shows instead and these items belong in the navigation panel.
 */
const HeaderRight = ({ className, hasRightMargin = true, ...props }: HeaderRightProps) => {
  return (
    // Hidden by a wrapper because Stack always sets `display: flex`, which a responsive `display` can't override
    <Box display={{ mobile: 'none', desktop: 'flex' }}>
      <Stack
        alignItems="center"
        className={clsx(className, { [styles.headerRightMargin]: hasRightMargin })}
        display="flex"
        horizontal
        marginRight={hasRightMargin ? { mobile: 'small', tablet: 'medium' } : undefined}
        space="small"
        {...props}
      />
    </Box>
  );
};

HeaderRight.displayName = HEADER_RIGHT_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderLogo
 * -----------------------------------------------------------------------------------------------*/

const HEADER_LOGO_NAME = 'HeaderLogo';

type HeaderLogoProps = BoxProps;

/** Stacks logo content vertically, e.g. a logo above a site name. */
const HeaderLogo = forwardRef<HTMLElement, HeaderLogoProps>((props, ref) => {
  return <Box alignItems="flexStart" display="flex" flexDirection="column" ref={ref} {...props} />;
});

HeaderLogo.displayName = HEADER_LOGO_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderMenuButton
 * -----------------------------------------------------------------------------------------------*/

const HEADER_MENU_BUTTON_NAME = 'HeaderMenuButton';

type HeaderMenuButtonProps = {
  /** Whether the menu is open. Switches the icon and label between "Open menu" and "Close menu", and sets `aria-expanded`. */
  open?: boolean;
  /** Called when the button is pressed. The consumer owns the open state. */
  onToggle?: () => void;
  /** Colour scheme of the button. Should match the Header's `variant`; it is not read from context. */
  variant: ContrastVariant;
} & Omit<ButtonRootProps, 'variant'>;

/**
 * Menu open/close button. Only shown up to the tablet breakpoint.
 */
const HeaderMenuButton = ({ open, onToggle, className, variant, ...props }: HeaderMenuButtonProps) => {
  return (
    <ButtonRoot
      // The button only shows an icon, so give it a name; consumers can still pass their own aria-label
      aria-expanded={!!open}
      aria-label={open ? 'Close menu' : 'Open menu'}
      className={clsx(helpers.upToTablet.flex, styles.mobileMenuButton, className, styles.menuButtonVariant[variant])}
      onPress={onToggle}
      {...props}
    >
      <Icon className={styles.menuButtonIcon[variant]} icon={open ? 'cross' : 'menu'} variant="decorativeIcons" />
    </ButtonRoot>
  );
};

HeaderMenuButton.displayName = HEADER_MENU_BUTTON_NAME;

/* -------------------------------------------------------------------------------------------------
 * HeaderUtility, HeaderUtilityLink
 * -----------------------------------------------------------------------------------------------*/

type HeaderUtilityProps = PropsWithChildren<{
  /** Line the links up with a `Container` of the same `contentWidth`. */
  contentWidth?: ContentWidth;
  /**
   * Name of the navigation landmark.
   * @default 'Utility'
   */
  'aria-label'?: string;
  className?: string;
}>;

/**
 * Thin dark bar above `Header.Main` with small text links, e.g. "Knowledge hub" and "Contact support".
 * Put `Header.UtilityLink` parts inside. Place it inside `Header.Root`, before `Header.Main`.
 */
const HeaderUtility = ({ contentWidth, className, children, ...props }: HeaderUtilityProps) => {
  return (
    <nav
      aria-label={props['aria-label'] ?? 'Utility'}
      className={clsx(styles.utilityBar, contentWidth && styles.utilityBarBounded, className)}
    >
      <div className={contentWidth ? containerStyles.contentWidth[contentWidth] : undefined}>
        <ul className={styles.utilityList}>{children}</ul>
      </div>
    </nav>
  );
};

HeaderUtility.displayName = 'HeaderUtility';

type HeaderLinkProps = PropsWithChildren<{
  href: string;
  /** Component to render instead of an `a`, e.g. a wrapper around a router `<Link>`. It receives `href`. */
  component?: LinkComponentType;
  className?: string;
}>;

/** A plain text link in `Header.Utility`. */
const HeaderUtilityLink = ({ href, component: LinkComponent = 'a', className, children }: HeaderLinkProps) => {
  const text = useText({ size: 'small' });

  return (
    <li>
      <LinkComponent className={clsx(styles.utilityLink, text, className)} href={href}>
        {children}
      </LinkComponent>
    </li>
  );
};

HeaderUtilityLink.displayName = 'HeaderUtilityLink';

/* -------------------------------------------------------------------------------------------------
 * HeaderAppName
 * -----------------------------------------------------------------------------------------------*/

type HeaderAppNameProps = PropsWithChildren<{ className?: string }>;

/** Name of the app beside the logo, after a thin divider. Shown in small capitals. */
const HeaderAppName = ({ className, children }: HeaderAppNameProps) => {
  const text = useText({ size: 'xsmall', weight: 'bold' });

  return <span className={clsx(styles.appName, text, className)}>{children}</span>;
};

HeaderAppName.displayName = 'HeaderAppName';

/* -------------------------------------------------------------------------------------------------
 * HeaderNav, HeaderNavItem
 * -----------------------------------------------------------------------------------------------*/

type HeaderNavProps = PropsWithChildren<{
  /**
   * Name of the navigation landmark.
   * @default 'Main'
   */
  'aria-label'?: string;
  className?: string;
}>;

/**
 * Main navigation links inside the header bar, from the desktop breakpoint (1024px) up. Below that, put the same
 * links in the navigation panel opened by `Header.MenuButton`. Put `Header.NavItem` parts inside.
 */
const HeaderNav = ({ className, children, ...props }: HeaderNavProps) => {
  return (
    <Box
      aria-label={props['aria-label'] ?? 'Main'}
      as="nav"
      className={clsx(styles.navWrapper, className)}
      display={{ mobile: 'none', desktop: 'flex' }}
    >
      <ul className={styles.nav}>{children}</ul>
    </Box>
  );
};

HeaderNav.displayName = 'HeaderNav';

type HeaderNavItemProps = HeaderLinkProps & {
  /** Marks the link as the current page: underlined, with `aria-current="page"`. */
  current?: boolean;
};

/** A link in `Header.Nav`. */
const HeaderNavItem = ({ href, current, component: LinkComponent = 'a', className, children }: HeaderNavItemProps) => {
  const text = useText({ size: 'small', weight: 'bold' });

  return (
    <li>
      <LinkComponent
        aria-current={current ? 'page' : undefined}
        className={clsx(styles.navLink, text, className)}
        href={href}
      >
        {children}
      </LinkComponent>
    </li>
  );
};

HeaderNavItem.displayName = 'HeaderNavItem';

/* -------------------------------------------------------------------------------------------------
 * HeaderAccount, HeaderAccountAction
 * -----------------------------------------------------------------------------------------------*/

type HeaderAccountProps = PropsWithChildren<{
  /** Signed-in person's name. */
  name: string;
  /** Their role, shown under the name. */
  role?: string;
  className?: string;
}>;

/**
 * Signed-in person's name and role, with actions such as Log out (`Header.AccountAction`) as children.
 * Usually inside `Header.Right`, which is hidden below 1024px, so repeat it in the navigation panel.
 */
const HeaderAccount = ({ name, role, className, children }: HeaderAccountProps) => {
  const nameText = useText({ size: 'small', weight: 'bold' });
  const roleText = useText({ size: 'xsmall' });

  return (
    <Stack alignItems="center" className={className} horizontal space="small">
      <span className={styles.account}>
        <span className={nameText}>{name}</span>
        {!!role && <span className={roleText}>{role}</span>}
      </span>
      {children}
    </Stack>
  );
};

HeaderAccount.displayName = 'HeaderAccount';

type HeaderAccountActionProps = PropsWithChildren<Omit<ButtonRootProps, 'children'>>;

/** Outlined button for an account action, e.g. Log out. Takes the header's text colour. */
const HeaderAccountAction = ({ className, children, ...props }: HeaderAccountActionProps) => {
  const text = useText({ size: 'small', weight: 'bold' });

  return (
    <ButtonRoot className={clsx(styles.accountAction, text, className)} {...props}>
      {children}
    </ButtonRoot>
  );
};

HeaderAccountAction.displayName = 'HeaderAccountAction';

/* -----------------------------------------------------------------------------------------------*/

const Root = Header;
const Main = HeaderMain;
const Utility = HeaderUtility;
const UtilityLink = HeaderUtilityLink;
const AppName = HeaderAppName;
const Nav = HeaderNav;
const NavItem = HeaderNavItem;
const Account = HeaderAccount;
const AccountAction = HeaderAccountAction;
const Left = HeaderLeft;
const Right = HeaderRight;
const Logo = HeaderLogo;
const TeWhatuOraLogo = HeaderTeWhatuOraLogo;
const MenuButton = HeaderMenuButton;

export {
  useHeader,
  Header,
  HeaderMain,
  HeaderLeft,
  HeaderRight,
  HeaderLogo,
  HeaderTeWhatuOraLogo,
  HeaderMenuButton,
  HeaderUtility,
  HeaderUtilityLink,
  HeaderAppName,
  HeaderNav,
  HeaderNavItem,
  HeaderAccount,
  HeaderAccountAction,
  //
  Root,
  Main,
  Left,
  Right,
  Logo,
  TeWhatuOraLogo,
  MenuButton,
  Utility,
  UtilityLink,
  AppName,
  Nav,
  NavItem,
  Account,
  AccountAction,
};
export type {
  HeaderProps,
  HeaderMainProps,
  HeaderUtilityProps,
  HeaderLinkProps,
  HeaderAppNameProps,
  HeaderNavProps,
  HeaderNavItemProps,
  HeaderAccountProps,
  HeaderAccountActionProps,
  HeaderLeftProps,
  HeaderRightProps,
  HeaderLogoProps,
  HeaderTeWhatuOraLogoProps,
  HeaderMenuButtonProps,
};
