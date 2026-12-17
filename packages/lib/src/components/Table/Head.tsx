import { PropsWithChildren } from 'react';

import { Box } from '../Box/Box';

export type TableHeadProps = PropsWithChildren;

/** Groups the header row. Holds one `Table.Row` of `Table.HeaderCell`s. */
export const Head = ({ children }: TableHeadProps) => <Box as="thead">{children}</Box>;

Head.displayName = 'Table.Head';
