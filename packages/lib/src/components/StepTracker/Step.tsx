import { ReactNode, useContext } from 'react';
import { clsx } from 'clsx';

import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';
import { ScreenReadersOnly } from '../ScreenReadersOnly/ScreenReadersOnly';
import { OrientationContext } from './Root';

import * as styles from './StepTracker.css';

export type StepStatus = 'complete' | 'current' | 'upcoming';

const defaultStatusText: Record<StepStatus, string> = {
  complete: 'Completed',
  current: 'Current step',
  upcoming: 'Not started',
};

export type StepTrackerStepProps = {
  /**
   * `complete` shows a tick, `current` a filled number, `upcoming` an outlined number. Mark one step `current`.
   * @default 'upcoming'
   */
  status?: StepStatus;
  /** Smaller text under the label, e.g. "Completed" or a date. Most useful in the vertical tracker. */
  description?: ReactNode;
  /**
   * Hidden text that tells screen reader users the step's status. Change it to translate it. Set it to `''` when the
   * `description` already says the status (e.g. "Completed"), so it isn't read twice.
   * @default 'Completed', 'Current step' or 'Not started'
   */
  statusText?: string;
  /** Additional CSS className. (Use `__patternlibrary__` for an example) */
  className?: string;
  /** The step's label. */
  children: ReactNode;
};

/**
 * One step or stage. The marker shows its number, or a tick once it is complete.
 *
 * @example
 * <StepTracker.Step description="Completed" status="complete">
 *   Request submitted
 * </StepTracker.Step>
 */
export const Step = ({ status = 'upcoming', description, statusText, className, children }: StepTrackerStepProps) => {
  const orientation = useContext(OrientationContext);
  const hiddenStatus = statusText ?? defaultStatusText[status];

  return (
    <Box
      aria-current={status === 'current' ? 'step' : undefined}
      as="li"
      className={clsx(styles.step[orientation], className)}
      data-status={status}
    >
      <span aria-hidden className={styles.marker}>
        {status === 'complete' && <Icon icon="check" variant="functionalIcons" />}
      </span>
      <div className={styles.text[orientation]}>
        <div className={styles.label[orientation]}>
          {children}
          {hiddenStatus && <ScreenReadersOnly>{`, ${hiddenStatus}`}</ScreenReadersOnly>}
        </div>
        {description && (
          <Box className={styles.description} color="neutral75">
            {description}
          </Box>
        )}
      </div>
    </Box>
  );
};

Step.displayName = 'StepTracker.Step';
