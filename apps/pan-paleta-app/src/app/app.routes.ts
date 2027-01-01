import type { Route } from '@angular/router';
import { provideNgtRenderer } from 'angular-three/dom';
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
    providers: [provideNgtRenderer()],
    loadComponent: () => import('./features/pallet').then((c) => c.PalletShellComponent),
  },
  {
    path: 'settings',
    loadComponent: () => import('./features/settings').then((c) => c.SettingsShellComponent),
  },

  {
    path: '**',
    loadComponent: () => import('./layout').then((c) => c.NotFoundComponent),
  },
];
