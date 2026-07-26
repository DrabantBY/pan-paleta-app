import type { Route } from '@angular/router';
import { PackageShell } from './features/package';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'package',
    pathMatch: 'full',
  },

  {
    path: 'package',
    component: PackageShell,
  },
];
