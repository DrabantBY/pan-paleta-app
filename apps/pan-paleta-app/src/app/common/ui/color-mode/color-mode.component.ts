import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { LocalStorageService } from '@libs/services';
import { COLOR_MODE, type ColorModeType } from '../../const';

@Component({
  selector: 'pal-color-mode',
  templateUrl: './color-mode.component.html',
  styleUrl: './color-mode.component.scss',
  imports: [MatIcon, MatIconButton],
})
export class ColorModeComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly ls = inject(LocalStorageService);

  protected readonly currentMode = signal<ColorModeType>(
    this.ls.getValue<ColorModeType>('mode') ?? COLOR_MODE.LIGHT,
  );

  constructor() {
    effect(() => {
      const currentMode = this.currentMode();
      this.doc.body.dataset['mode'] = currentMode;
      this.ls.setValue('mode', currentMode);
    });
  }

  protected changeMode(): void {
    this.currentMode.update((prev) =>
      prev === COLOR_MODE.LIGHT ? COLOR_MODE.DARK : COLOR_MODE.LIGHT,
    );
  }
}
