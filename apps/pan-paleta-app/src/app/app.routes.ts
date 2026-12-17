import type { Route } from '@angular/router';
import { provideNgtRenderer } from 'angular-three/dom';
import { matchTabletGuard } from './common/guards';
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
    children: [
      {
        path: '',
        loadComponent: () => import('./features/pallet').then((c) => c.PalletShellComponent),
      },
      {
        path: '',
        canMatch: [matchTabletGuard],
        outlet: 'actions',
        loadComponent: () =>
          import('./features/pallet/components/report-sheet/report-sheet.component').then(
            (c) => c.ReportSheetComponent,
          ),
      },
    ],
  },
];
