import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/app/routes';
import { ShellGuards } from '@/app/ShellGuards';

/** Root component: providers wrap the router, guards sit above it. Nothing else. */
export const App = () => (
  <AppProviders>
    <ShellGuards />
    <AppRoutes />
  </AppProviders>
);
