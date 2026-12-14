import { PropsWithChildren, TdHTMLAttributes } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './Table.css';

export type TableCellProps = PropsWithChildren<{
  /**
   * Makes this the row's heading (a `th` with `scope="row"`), for the cell that names the row, e.g. the person.
   * It looks like any other cell.
   * @default false
   */
  rowHeader?: boolean;
  /**
   * Which side the content sits on. Use `end` for numbers and row actions.
   * @default 'start'
   */
  align?: keyof typeof styles.align;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
}> &
  Pick<TdHTMLAttributes<HTMLTableCellElement>, 'colSpan' | 'headers'>;

/**
 * A data cell. It can hold text, links, `Badge`s and small `Button`s. Long content wraps rather than being cut off.
 *
 * @example
 * <Table.Cell>Approved</Table.Cell>
 */
export const Cell = ({ rowHeader = false, align = 'start', className, children, ...rest }: TableCellProps) => (
  <Box
    as={rowHeader ? 'th' : 'td'}
    className={clsx(styles.cell, styles.align[align], className)}
    scope={rowHeader ? 'row' : undefined}
    {...rest}
  >
    {children}
  </Box>
);

Cell.displayName = 'Table.Cell';
