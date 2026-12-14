import { PropsWithChildren } from 'react';

import { Box } from '../Box/Box';

export type TableRowProps = PropsWithChildren;

/** One row of cells. Rows have no hover or selected state. */
export const Row = ({ children }: TableRowProps) => <Box as="tr">{children}</Box>;

Row.displayName = 'Table.Row';
