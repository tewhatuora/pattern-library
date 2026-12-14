import { ReactNode, createContext } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';

import * as styles from './StepTracker.css';

export type StepTrackerOrientation = keyof typeof styles.root;

export const OrientationContext = createContext<StepTrackerOrientation>('horizontal');

export type StepTrackerRootProps = {
  /** Accessible name for the list, e.g. "Form progress" or "Stages". */
  label: string;
  /**
   * `horizontal`: numbered steps in a row, labels below, for the steps of a form. `vertical`: steps down the page with
   * room for a description, for the stages of a case.
   * @default 'horizontal'
   */
  orientation?: StepTrackerOrientation;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
  /** `StepTracker.Step`s, in order. They are numbered automatically. */
  children: ReactNode;
};

/**
 * Shows where the user is in a series of steps or stages, and which are done. It's a numbered list, so screen readers
 * announce the number of steps and each one's position. It shows progress only; it doesn't link to the steps.
 *
 * @example
 * <StepTracker.Root label="Form progress">
 *   <StepTracker.Step status="current">Details</StepTracker.Step>
 *   <StepTracker.Step>Documents</StepTracker.Step>
 *   <StepTracker.Step>Review</StepTracker.Step>
 * </StepTracker.Root>
 */
export const Root = ({ label, orientation = 'horizontal', className, children }: StepTrackerRootProps) => (
  <OrientationContext.Provider value={orientation}>
    <Box aria-label={label} as="ol" className={clsx(styles.root[orientation], className)}>
      {children}
    </Box>
  </OrientationContext.Provider>
);

Root.displayName = 'StepTracker.Root';
