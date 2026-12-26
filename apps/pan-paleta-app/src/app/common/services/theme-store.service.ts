import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { LocalStorageService } from '@libs/services';
import type { ThemeModeType } from '../const';

@Service()
export class ThemeStoreService {
  private readonly doc = inject(DOCUMENT);
  private readonly ls = inject(LocalStorageService);

  private readonly themePaletteState = signal<string | null>(
    this.ls.getValue('palette', 'azure-blue'),
  );
  private readonly themeModeState = signal<ThemeModeType | null>(
    this.ls.getValue<ThemeModeType>('mode'),
  );

  readonly themePalette = this.themePaletteState.asReadonly();
  readonly themeMode = this.themeModeState.asReadonly();

  initThemeState(): void {
    const themePalette = this.themePaletteState();
    if (themePalette) this.doc.body.dataset['palette'] = themePalette;
    else this.doc.body.removeAttribute('data-palette');

    const themeMode = this.themeModeState();
    if (themeMode) this.doc.body.dataset['mode'] = themeMode;
    else this.doc.body.removeAttribute('data-mode');
  }

  updateThemePalette(palette: string | null): void {
    this.themePaletteState.set(palette);
    if (palette) {
      this.ls.setValue('palette', palette);
      this.doc.body.dataset['palette'] = palette;
    } else {
      this.doc.body.removeAttribute('data-palette');
      this.ls.deleteValue('palette');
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
