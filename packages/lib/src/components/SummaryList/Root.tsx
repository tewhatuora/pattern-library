import { PropsWithChildren } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './SummaryList.css';

export type SummaryListRootProps = PropsWithChildren<{
  /**
   * Number of columns of pairs from 768px up. Below that the pairs always stack in one column.
   * @default 2
   */
  columns?: 1 | 2;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
}>;

/**
 * Label and value pairs for reading a record, as a description list (`dl`). Holds `SummaryList.Item`s.
 *
 * @example
 * <SummaryList.Root>
 *   <SummaryList.Item label="Case reference">CWSC-26-0012</SummaryList.Item>
 *   <SummaryList.Item label="Case type">New</SummaryList.Item>
 * </SummaryList.Root>
 */
export const Root = ({ columns = 2, className, children }: SummaryListRootProps) => (
  <Box as="dl" className={clsx(styles.columns[columns], className)}>
    {children}
  </Box>
);

Root.displayName = 'SummaryList.Root';
