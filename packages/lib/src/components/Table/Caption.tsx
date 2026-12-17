import { PropsWithChildren } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './Table.css';

export type TableCaptionProps = PropsWithChildren<{
  /**
   * Hide the caption visually but keep it for screen readers, for when a heading or text above the table already
   * says the same.
   * @default false
   */
  visuallyHidden?: boolean;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
}>;

/**
 * Names and describes the table for screen readers. Put it first inside `Table.Root`.
 *
 * @example
 * <Table.Caption>Cases, ordered by due date</Table.Caption>
 */
export const Caption = ({ visuallyHidden = false, className, children }: TableCaptionProps) => (
  <Box as="caption" className={clsx(styles.caption, visuallyHidden && styles.captionHidden, className)}>
    {children}
  </Box>
);

Caption.displayName = 'Table.Caption';
