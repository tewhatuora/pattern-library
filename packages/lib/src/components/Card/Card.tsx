import type { JSX } from 'react';
import { PropsWithChildren, useMemo } from 'react';
import { clsx } from 'clsx';

import { vars } from '../../themes/vars.css';

import { Box } from '../Box/Box';

import * as styles from './Card.css';

export const CardStyles = styles;

type Color = Exclude<keyof typeof vars.color, 'semantic'>;

export type CardProps = {
  /** Removes the box-shadow. */
  noShadow?: boolean;
  /**
   * Draws a border. `true` uses the theme's card border colour; a colour token name, e.g. `'primary25'`, uses that
   * colour. Without it the card has no border.
   */
  border?: Color | true;
  /**
   * `dark` fills the card with the theme's dark card colour and makes its text light, e.g. for a highlighted stat tile.
   * @default 'default'
   */
  tone?: 'default' | 'dark';
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
} & Pick<JSX.IntrinsicElements['div'], 'children'>;

/**
 * Shadowed container that groups related content.
 *
 * @example
 * <Card border="primary25">
 *   <Text>Card content</Text>
 * </Card>
 */
export const Card = ({
  noShadow = false,
  border,
  tone = 'default',
  children,
  className,
}: PropsWithChildren<CardProps>) => {
  const cardClassNames = useMemo(() => {
    return clsx(
      styles.card,
      {
        [styles.variants.noShadow]: noShadow,
        [styles.variants.bordered]: !!border,
        [styles.variants.dark]: tone === 'dark',
      },
      className,
    );
  }, [noShadow, border, tone, className]);

  // A named colour is set inline; `true` keeps the card border token from the stylesheet
  const borderStyle = border && border !== true ? { borderColor: vars.color[border] } : undefined;

  return (
    <Box as="div" className={cardClassNames} style={borderStyle}>
      {children}
    </Box>
  );
};

Card.displayName = 'Card';
