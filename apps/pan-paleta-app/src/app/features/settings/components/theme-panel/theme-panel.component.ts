import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { THEME_MODE, THEME_PALETTE, type ThemeModeType } from '../../../../common/const';
import { ThemeStoreService } from '../../../../common/services';
import type { ToggleListItemData } from '../../../../common/types';
import { ExpandPanelComponent, ToggleListComponent } from '../../../../common/ui';

@Component({
  selector: 'pal-theme-panel',
  templateUrl: './theme-panel.component.html',
  imports: [ExpandPanelComponent, ToggleListComponent, TranslocoPipe],
})
export class ThemePanelComponent {
  private readonly themeStore = inject(ThemeStoreService);
  protected readonly currentMode = this.themeStore.themeMode;
  protected readonly currentPalette = this.themeStore.themePalette;

  protected readonly modeList: ToggleListItemData<ThemeModeType | null>[] = [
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

  protected readonly paletteList: ToggleListItemData<string>[] = THEME_PALETTE.map((palette) => ({
    label: palette,
    icon: 'drop',
    value: palette,
    color: `var(--${palette}-primary)`,
  }));

  protected updatePalette(palette: string | null): void {
    this.themeStore.updateThemePalette(palette);
  }

  protected updateMode(mode: ThemeModeType | null): void {
    this.themeStore.updateThemeMode(mode);
  }
}
