import { useId } from 'react';
import { clsx } from 'clsx';

import { LinkComponentType } from '@/src/types';

import { AnchorLink } from '../AnchorLink/AnchorLink';
import { Box } from '../Box/Box';

import * as styles from './ContentsList.css';

export const ContentsListStyles = styles;

export type ContentsListItem = {
  /** Link text, usually the heading it jumps to. */
  label: string;
  /** Destination, usually `#` and the section heading's `id`. */
  href: string;
};

export type ContentsListProps = {
  /** The sections, in page order. */
  items: ContentsListItem[];
  /**
   * Title shown above the links. It also names the navigation landmark.
   * @default 'On this page'
   */
  title?: string;
  /** Component to render each link with, e.g. a wrapper around a router `<Link />`. Passed to AnchorLink. */
  component?: LinkComponentType;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
};

/**
 * An "On this page" list of links to the sections of a long page. Links are underlined on hover only and have no
 * chevron. It's a navigation landmark named by its title.
 *
 * @example
 * <ContentsList
 *   items={[
 *     { label: 'Case summary', href: '#case-summary' },
 *     { label: 'Key dates', href: '#key-dates' },
 *   ]}
 * />
 */
export const ContentsList = ({ items, title = 'On this page', component, className }: ContentsListProps) => {
  const titleId = useId();

  return (
    <Box aria-labelledby={titleId} as="nav" className={clsx(styles.nav, className)}>
      <div className={styles.title} id={titleId}>
        {title}
      </div>
      <Box as="ul" className={styles.list}>
        {items.map((item) => (
          <li key={item.href}>
            <AnchorLink component={component} hideUnderline noIcon noVisited size="small" to={item.href}>
              {item.label}
            </AnchorLink>
          </li>
        ))}
      </Box>
    </Box>
  );
};

ContentsList.displayName = 'ContentsList';
