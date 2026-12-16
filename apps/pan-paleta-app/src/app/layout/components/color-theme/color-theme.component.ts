import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { COLOR_THEME } from '../../../common/const';

@Component({
  selector: 'pal-color-theme',
  templateUrl: './color-theme.component.html',
  styleUrl: './color-theme.component.scss',
  imports: [MatIcon, MatMenu, MatMenuItem, MatMenuTrigger, MatMenuContent],
})
export class ColorThemeComponent {
  protected readonly themes = COLOR_THEME.map((theme) => ({
    name: theme,
    icon: 'drop',
    color: `var(--${theme}-primary)`,
  }));

  readonly theme = input.required<string>();
  readonly themeEvent = output<string>();

  protected emitThemeEvent(theme: string): void {
    this.themeEvent.emit(theme);
  }
}
