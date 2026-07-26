import type { Route } from '@angular/router';
import { PalPackageShell } from './features/package';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'package',
    pathMatch: 'full',
  },

  {
    path: 'package',
    component: PalPackageShell,
  },

  {
    path: 'pallet',
    loadComponent: () =>
      import('./features/pallet').then((c) => c.PalPalletShell),
  },
];
