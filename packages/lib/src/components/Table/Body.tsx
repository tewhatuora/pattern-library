import { PropsWithChildren } from 'react';

import { Box } from '../Box/Box';

export type TableBodyProps = PropsWithChildren;

/** Groups the data rows. Holds `Table.Row`s of `Table.Cell`s, or one `Table.Message` for an empty or loading table. */
export const Body = ({ children }: TableBodyProps) => <Box as="tbody">{children}</Box>;

Body.displayName = 'Table.Body';
