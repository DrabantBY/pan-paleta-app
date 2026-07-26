import {
  type EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { SVG_ICONS } from './svg-icons';

export const provideSvgIcons = (): EnvironmentProviders =>
  makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const registry = inject(MatIconRegistry);
      const sanitizer = inject(DomSanitizer);

      for (const name of SVG_ICONS) {
        registry.addSvgIcon(
          name,
          sanitizer.bypassSecurityTrustResourceUrl(`icons/${name}.svg`),
        );
      }
    }),
  ]);
