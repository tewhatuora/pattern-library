import { PropsWithChildren, ReactNode } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './SummaryList.css';

export type SummaryListItemProps = PropsWithChildren<{
  /** The label (`dt`), e.g. "Case reference". */
  label: ReactNode;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
}>;

/**
 * One label and its value. The value is the children (`dd`). Show an empty value as text, e.g. "—" or "Not provided",
 * so the pair still makes sense to a screen reader.
 *
 * @example
 * <SummaryList.Item label="Due">14 Dec 2026</SummaryList.Item>
 */
export const Item = ({ label, className, children }: SummaryListItemProps) => (
  <Box className={clsx(styles.item, className)}>
    <Box as="dt" className={styles.label}>
      {label}
    </Box>
    <Box as="dd" className={styles.value}>
      {children}
    </Box>
  </Box>
);

Item.displayName = 'SummaryList.Item';
