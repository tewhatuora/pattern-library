import { HTMLAttributes, RefAttributes } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './Table.css';

export type TableRootProps = {
  /**
   * Accessible name for the box the table scrolls in. Screen reader users hear it when they focus the box, so
   * describe the table, e.g. "Cases".
   */
  label: string;
  /** Additional CSS className, applied to the scrolling box. (Use `__patternlibrary__` for an example) */
  className?: string;
  /** `Table.Caption`, `Table.Head` and `Table.Body`. */
  children: React.ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'aria-label' | 'children' | 'className' | 'color'> &
  RefAttributes<HTMLDivElement>;

/**
 * A table of records, built on a native `<table>`. It sits in a box that scrolls sideways when the table is wider
 * than its space, so wide tables never make the whole page scroll. The box can be focused, so keyboard users can
 * scroll it.
 *
 * @example
 * <Table.Root label="Cases">
 *   <Table.Head>
 *     <Table.Row>
 *       <Table.HeaderCell>Name</Table.HeaderCell>
 *       <Table.HeaderCell>Status</Table.HeaderCell>
 *     </Table.Row>
 *   </Table.Head>
 *   <Table.Body>
 *     <Table.Row>
 *       <Table.Cell>Jane</Table.Cell>
 *       <Table.Cell>Approved</Table.Cell>
 *     </Table.Row>
 *   </Table.Body>
 * </Table.Root>
 */
export const Root = ({ label, className, children, ...rest }: TableRootProps) => (
  <Box aria-label={label} className={clsx(styles.scroll, className)} role="region" tabIndex={0} {...rest}>
    <Box as="table" className={styles.table}>
      {children}
    </Box>
  </Box>
);

Root.displayName = 'Table.Root';
