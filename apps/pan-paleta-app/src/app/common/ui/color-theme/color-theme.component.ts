import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { LocalStorageService } from '@libs/services';
import { COLOR_THEME } from '../../const';

@Component({
  selector: 'pal-color-theme',
  templateUrl: './color-theme.component.html',
  styleUrl: './color-theme.component.scss',
  imports: [MatIcon, MatMenu, MatIconButton, MatMenuItem, MatMenuTrigger, MatMenuContent],
})
export class ColorThemeComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly ls = inject(LocalStorageService);

  protected readonly themes = COLOR_THEME.map((theme) => ({
    name: theme,
    label: theme.toUpperCase(),
    icon: 'drops',
    color: `var(--${theme}-primary)`,
  }));
  protected readonly currentTheme = signal<string>(this.ls.getValue('theme') ?? 'azure');

  constructor() {
    effect(() => {
      const currentTheme = this.currentTheme();
      this.doc.body.dataset['theme'] = currentTheme;
      this.ls.setValue('theme', currentTheme);
    });
  }

  protected changeTheme(theme: string): void {
    this.currentTheme.set(theme);
  }
}
