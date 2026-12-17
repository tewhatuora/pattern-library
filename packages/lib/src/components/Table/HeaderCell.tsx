import { PropsWithChildren, ThHTMLAttributes } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';
import { IconType } from '../Icon/icons';

import * as styles from './Table.css';

export type TableSortDirection = 'none' | 'ascending' | 'descending';

export type TableHeaderCellProps = PropsWithChildren<{
  /**
   * Which way the column is sorted now. Set it on every sortable column: `none` for the ones the table isn't
   * sorted by. Leave it out for a column that can't be sorted.
   */
  sort?: TableSortDirection;
  /**
   * Called when the user activates the sort button. The table doesn't sort anything itself: sort your data, then
   * pass the new `sort` values. Needs `sort`.
   */
  onSort?: () => void;
  /**
   * Which side the text sits on. Use `end` for numbers.
   * @default 'start'
   */
  align?: keyof typeof styles.align;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
}> &
  Pick<ThHTMLAttributes<HTMLTableCellElement>, 'colSpan' | 'id' | 'abbr'>;

const sortIcons: Record<TableSortDirection, IconType> = {
  none: 'sort',
  ascending: 'arrow_up',
  descending: 'arrow_down',
};

/**
 * A column heading. With `sort` and `onSort` the label becomes a button, and `aria-sort` tells screen readers the
 * current order.
 *
 * @example
 * <Table.HeaderCell sort="ascending" onSort={() => setSort('descending')}>
 *   Name
 * </Table.HeaderCell>
 */
export const HeaderCell = ({ sort, onSort, align = 'start', className, children, ...rest }: TableHeaderCellProps) => (
  <Box
    aria-sort={sort}
    as="th"
    className={clsx(styles.headerCell, styles.align[align], className)}
    scope="col"
    {...rest}
  >
    {sort && onSort ? (
      <Box as="button" className={styles.sortButton} type="button" onClick={onSort}>
        {children}
        <Icon icon={sortIcons[sort]} variant="functionalIcons" />
      </Box>
    ) : (
      children
    )}
  </Box>
);

HeaderCell.displayName = 'Table.HeaderCell';
