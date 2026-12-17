import { PropsWithChildren } from 'react';
import { clsx } from 'clsx';

import { Box, BoxProps } from '../Box/Box';
import * as styles from './Container.css';

export const ContainerStyles = styles;

export type ContainerProps = {
  /**
   * Stop the content growing past a maximum width, centred, with smaller side margins than the default.
   * `wide` = 1440px (dashboards, detail pages), `narrow` = 1024px (forms). Omit for the default: no maximum width and
   * 120px side margins from tablet up.
   */
  contentWidth?: keyof typeof styles.contentWidth;
  className?: string;
} & BoxProps;

/**
 * Applies the page's side margins to its content (larger from tablet up). Put `Row` components inside it.
 *
 * @example
 * <Container>
 *   <Row>
 *     <Column columns={12}>Content</Column>
 *   </Row>
 * </Container>
 *
 * @example
 * // Workforce pages: content up to 1440px wide, centred
 * <Container contentWidth="wide">…</Container>
 */
export const Container = ({ children, className, contentWidth, ...boxProps }: PropsWithChildren<ContainerProps>) => {
  const widthClass = contentWidth ? styles.contentWidth[contentWidth] : styles.container;

  return (
    <Box as="div" className={clsx(widthClass, className)} {...boxProps}>
      {children}
    </Box>
  );
};
