import { Meta } from '@storybook/react-vite';

import { DashboardPage } from './DashboardPage';
import { DetailPage } from './DetailPage';
import { FormPage } from './FormPage';
import { SignInPage } from './SignInPage';

/**
 * Page templates for workforce (staff) apps, from the 2026 pattern library review. Copy the one closest to your page.
 * The dashboard, detail and form pages share one base page (`WorkforcePage.tsx`): header, optional white band, grey
 * page with content up to 1440px (1024px for forms), and the compact footer. They render in every theme; they are
 * designed for Workforce.
 */
export default {
  title: 'Templates/Workforce',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    // Widths and the main and side layout only show on wide screens
    chromatic: { viewports: [375, 1280, 1920] },
  },
} as Meta;

/** Centred card with the app name and a single sign-on button */
export const SignIn = () => <SignInPage />;

/** Greeting and stat tiles in a white band, then the cases table */
export const Dashboard = () => <DashboardPage />;

/** Title card, then summary lists beside the contents list, next action and activity timeline */
export const Detail = () => <DetailPage />;

/** Step tracker, then a card per group of questions in a narrow column, and the form buttons */
export const Form = () => <FormPage />;
