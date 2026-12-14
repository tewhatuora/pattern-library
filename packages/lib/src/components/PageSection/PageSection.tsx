import { PropsWithChildren } from 'react';
import { clsx } from 'clsx';

import { Box, BoxProps } from '../Box/Box';

import * as styles from './PageSection.css';

export const PageSectionStyles = styles;

export type PageSectionProps = PropsWithChildren<
  {
    /**
     * Background: `base` is the page colour from the theme (pale grey in Workforce), `raised` is white.
     * @default 'base'
     */
    tone?: keyof typeof styles.tone;
    /**
     * Element to render. Use `main` for the band that holds the page's main content.
     * @default 'div'
     */
    as?: 'div' | 'section' | 'main';
    /**
     * Make the band at least as tall as the screen, e.g. for a sign-in page. Add `display="flex"`,
     * `flexDirection="column"` and `justifyContent="center"` to centre its content vertically.
     * @default false
     */
    fillHeight?: boolean;
    /** Additional CSS className. (Use `__patternlibrary__` for an example) */
    className?: string;
  } & Omit<BoxProps, 'as' | 'className' | 'backgroundColor'>
>;

/**
 * A full-width band of the page with a theme background. Put a `Container` inside it to line the content up with the
 * header. Stack bands to build a page: for example a white band with a greeting, then the grey page with cards.
 * Box spacing props such as `paddingY` set the space inside the band.
 *
 * @example
 * <PageSection as="main" paddingY="large">
 *   <Container contentWidth="wide">…</Container>
 * </PageSection>
 */
export const PageSection = ({
  tone = 'base',
  as = 'div',
  fillHeight = false,
  className,
  children,
  ...boxProps
}: PageSectionProps) => (
  <Box as={as} className={clsx(styles.tone[tone], fillHeight && styles.fillHeight, className)} {...boxProps}>
    {children}
  </Box>
);

PageSection.displayName = 'PageSection';
