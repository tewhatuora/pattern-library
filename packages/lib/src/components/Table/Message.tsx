import { PropsWithChildren } from 'react';

import { Box } from '../Box/Box';

import * as styles from './Table.css';

export type TableMessageProps = PropsWithChildren<{
  /** Number of columns in the table, so the message spans the whole row. */
  colSpan: number;
}>;

/**
 * One full-width row for a message in place of data: a "No results" text, or a `Loader`. Put it alone in `Table.Body`.
 *
 * @example
 * <Table.Body>
 *   <Table.Message colSpan={3}>No safety checks match your search.</Table.Message>
 * </Table.Body>
 */
export const Message = ({ colSpan, children }: TableMessageProps) => (
  <Box as="tr">
    <Box as="td" className={styles.message} colSpan={colSpan}>
      {children}
    </Box>
  </Box>
);

Message.displayName = 'Table.Message';
