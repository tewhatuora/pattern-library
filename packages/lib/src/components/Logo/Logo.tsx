import { ElementType } from 'react';
import { clsx } from 'clsx';

import TeWhatuOraLogoLight from '../../assets/te-whatu-ora-logo-light.svg?component';
import TeWhatuOraLogoDark from '../../assets/te-whatu-ora-logo-dark.svg?component';

import type { ContrastVariant, LinkComponentType } from '../../types';

import * as styles from './Logo.css';

export const LogoStyles = styles;

export type LogoProps = {
  /**
   * Background the logo sits on: `light` gives the dark logo, `dark` the white one.
   * @default 'light'
   */
  variant?: ContrastVariant;
  /**
   * Width of the logo.
   * @default 'medium'
   */
  size?: keyof typeof styles.size;
  /** Makes the logo a link, e.g. to the home page. */
  href?: string;
  /** Component to render the link with, e.g. a wrapper around a router `<Link>`. Used only with `href`. */
  component?: LinkComponentType;
  /**
   * Accessible name. The default names the organisation; override it if the link's purpose differs.
   * @default 'Health New Zealand | Te Whatu Ora'
   */
  'aria-label'?: string;
  className?: string;
};

/**
 * The Health New Zealand | Te Whatu Ora logo on its own, for places outside `Header`, such as a sign-in card or the
 * footer. Pass `href` to make it a link.
 *
 * @example
 * <Logo href="/" />
 */
export const Logo = ({
  variant = 'light',
  size = 'medium',
  href,
  component: LinkComponent = 'a',
  className,
  ...props
}: LogoProps) => {
  const Artwork = (variant === 'light' ? TeWhatuOraLogoDark : TeWhatuOraLogoLight) as ElementType;
  const label = props['aria-label'] ?? 'Health New Zealand | Te Whatu Ora';
  const classes = clsx(styles.logo, styles.size[size], className);

  if (href) {
    return (
      <LinkComponent aria-label={label} className={classes} href={href}>
        <Artwork aria-hidden className={styles.svg} focusable={false} />
      </LinkComponent>
    );
  }

  return (
    <span aria-label={label} className={classes} role="img">
      <Artwork aria-hidden className={styles.svg} focusable={false} />
    </span>
  );
};

Logo.displayName = 'Logo';
