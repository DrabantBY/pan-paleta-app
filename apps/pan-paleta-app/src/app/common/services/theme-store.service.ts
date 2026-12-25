import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { LocalStorageService } from '@libs/services';
import type { ThemeModeType } from '../const';

@Service()
export class ThemeStoreService {
  private readonly doc = inject(DOCUMENT);
  private readonly ls = inject(LocalStorageService);

  private readonly themeColorState = signal<string | null>(this.ls.getValue('color', 'azure-blue'));
  private readonly themeModeState = signal<ThemeModeType | null>(
    this.ls.getValue<ThemeModeType>('mode'),
  );

  readonly themeColor = this.themeColorState.asReadonly();
  readonly themeMode = this.themeModeState.asReadonly();

  initThemeState(): void {
    const themeColor = this.themeColorState();
    if (themeColor) this.doc.body.dataset['color'] = themeColor;
    else this.doc.body.removeAttribute('data-color');

    const themeMode = this.themeModeState();
    if (themeMode) this.doc.body.dataset['mode'] = themeMode;
    else this.doc.body.removeAttribute('data-mode');
  }

  updateThemeColor(color: string | null): void {
    this.themeColorState.set(color);
    if (color) {
      this.ls.setValue('color', color);
      this.doc.body.dataset['color'] = color;
    } else {
      this.doc.body.removeAttribute('data-color');
      this.ls.deleteValue('color');
    }
  }

  updateThemeMode(mode: ThemeModeType | null): void {
    this.themeModeState.set(mode);
    if (mode) {
      this.ls.setValue('mode', mode);
      this.doc.body.dataset['mode'] = mode;
    } else {
      this.doc.body.removeAttribute('data-mode');
      this.ls.deleteValue('mode');
    }
  }
}
