import { ReactNode } from 'react';

import { Box } from '../Box/Box';

import * as styles from './ActivityTimeline.css';

export type ActivityTimelineItemProps = {
  /** What happened, e.g. "Clearance confirmed". Shown in bold. */
  title: ReactNode;
  /** Who did it, e.g. "By central.team@tewhatuora.govt.nz (Central Safety Check Team)". Shown in grey italics. */
  byline?: ReactNode;
  /** The record's status after the event, e.g. "Approved". */
  status?: ReactNode;
  /** When it happened, as shown, e.g. "23 Oct 2026, 11:53 am". */
  date?: ReactNode;
  /** Machine-readable date and time for `date`, e.g. "2026-10-23T11:53". Renders the date in a `time` element. */
  dateTime?: string;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
};

/**
 * One event: a bold title, then who did it, the status and the date, each on its own line.
 *
 * @example
 * <ActivityTimeline.Item
 *   byline="By Central Safety Check Team"
 *   date="23 Oct 2026, 11:53 am"
 *   dateTime="2026-10-23T11:53"
 *   status="Approved"
 *   title="Clearance confirmed"
 * />
 */
export const Item = ({ title, byline, status, date, dateTime, className }: ActivityTimelineItemProps) => (
  <Box as="li" className={className}>
    <div className={styles.title}>{title}</div>
    {byline && (
      <Box className={styles.byline} color="neutral75">
        {byline}
      </Box>
    )}
    {status && <div className={styles.detail}>{status}</div>}
    {date && (
      <Box className={styles.detail} color="neutral75">
        {dateTime ? <time dateTime={dateTime}>{date}</time> : date}
      </Box>
    )}
  </Box>
);

Item.displayName = 'ActivityTimeline.Item';
