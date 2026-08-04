import type { Route } from '@angular/router';
import { PackageShellComponent } from './features/package';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'package',
    pathMatch: 'full',
  },
  {
    path: 'package',
    component: PackageShellComponent,
  },
  {
    path: 'pallet',
    loadComponent: () => import('./features/pallet').then((c) => c.PalletShellComponent),
  },
];
