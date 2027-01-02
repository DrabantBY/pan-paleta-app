import type { Route } from '@angular/router';
import { provideNgtRenderer } from 'angular-three/dom';
import { AuthShellComponent } from './features/auth';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'package',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    component: AuthShellComponent,
  },
  {
    path: 'package',
    loadComponent: () => import('./features/package').then((c) => c.PackageShellComponent),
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
