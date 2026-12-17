import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { LocalStorageService } from '@libs/services';
import { COLOR_MODE, type ColorModeType } from '../const';

@Service()
export class ColorPaletteStoreService {
  private readonly doc = inject(DOCUMENT);
  private readonly ls = inject(LocalStorageService);

  private readonly colorThemeState = signal<string>(this.ls.getValue('theme') ?? 'azure');
  private readonly colorModeState = signal<ColorModeType>(
    this.ls.getValue<ColorModeType>('mode') ?? COLOR_MODE.LIGHT,
  );

  readonly colorMode = this.colorModeState.asReadonly();
  readonly colorTheme = this.colorThemeState.asReadonly();

  constructor() {
    this.doc.body.dataset['theme'] = this.colorThemeState();
    this.doc.body.dataset['mode'] = this.colorModeState();
  }

  updateTheme(theme: string): void {
    this.colorThemeState.set(theme);
    this.ls.setValue('theme', theme);
    this.doc.body.dataset['theme'] = theme;
  }

  updateMode(mode: ColorModeType): void {
    this.colorModeState.set(mode);
    this.ls.setValue('mode', mode);
    this.doc.body.dataset['mode'] = mode;
  }
}
