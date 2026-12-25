import { Component, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatDivider, MatList, MatListItem, MatListItemIcon } from '@angular/material/list';
import { MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS, MatSlideToggle } from '@angular/material/slide-toggle';
import { THEME_COLOR, THEME_MODE, type ThemeModeType } from '../../../../common/const';
import { ThemeStoreService } from '../../../../common/services';
import { ExpandPanelComponent } from '../../../../common/ui';

@Component({
  selector: 'pal-theme-panel',
  templateUrl: './theme-panel.component.html',
  styleUrl: './theme-panel.component.scss',
  providers: [
    {
      provide: MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS,
      useValue: { disableToggleValue: true },
    },
  ],
  imports: [
    MatIcon,
    MatList,
    MatListItem,
    MatListItemIcon,
    ExpandPanelComponent,
    MatSlideToggle,
    MatDivider,
  ],
})
export class ThemePanelComponent {
  private readonly themeStore = inject(ThemeStoreService);
  protected readonly currentMode = this.themeStore.themeMode;
  protected readonly currentColor = this.themeStore.themeColor;
  protected readonly themes = [
    {
      label: 'auto',
      icon: 'routine',
      value: null,
    },
    {
      label: THEME_MODE.DARK,
      icon: THEME_MODE.DARK,
      value: THEME_MODE.DARK,
    },
    {
      label: THEME_MODE.LIGHT,
      icon: THEME_MODE.LIGHT,
      value: THEME_MODE.LIGHT,
    },
  ];

  protected readonly palettes = THEME_COLOR.map((theme) => ({
    name: theme,
    icon: 'drop',
    color: `var(--${theme}-primary)`,
  }));

  protected updateColor(color: string | null): void {
    this.themeStore.updateThemeColor(color);
  }

  protected updateMode(mode: ThemeModeType | null): void {
    this.themeStore.updateThemeMode(mode);
  }

  protected check(data: unknown): void {
    console.log(data);
  }
}
