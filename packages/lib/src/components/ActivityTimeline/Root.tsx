import { ReactNode } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './ActivityTimeline.css';

export type ActivityTimelineRootProps = {
  /** Accessible name for the list, e.g. "Activity". Leave it out when a heading right above already names it. */
  label?: string;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
  /** `ActivityTimeline.Item`s, in the order to show them (usually newest first). */
  children: ReactNode;
};

/**
 * A list of things that happened to a record, such as status changes and notes. It's an ordered list: pass the events
 * in the order to show them, usually newest first.
 *
 * @example
 * <ActivityTimeline.Root>
 *   <ActivityTimeline.Item byline="By Central Safety Check Team" date="23 Oct 2026, 11:53 am" title="Clearance confirmed" />
 * </ActivityTimeline.Root>
 */
export const Root = ({ label, className, children }: ActivityTimelineRootProps) => (
  <Box aria-label={label} as="ol" className={clsx(styles.list, className)}>
    {children}
  </Box>
);

Root.displayName = 'ActivityTimeline.Root';
