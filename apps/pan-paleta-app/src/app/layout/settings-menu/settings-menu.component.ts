// import { Component, inject } from '@angular/core';
// import { MatIcon } from '@angular/material/icon';
// import {
//   MatListItem,
//   MatListItemIcon,
//   MatListItemMeta,
//   MatListItemTitle,
// } from '@angular/material/list';
// import { MatMenu, MatMenuContent, MatMenuTrigger } from '@angular/material/menu';
// import { BreakpointService } from '@libs/services';
// import type { ColorModeType } from '../../common/const';
// import { ColorPaletteStoreService } from '../../common/services/color-palette-store.service';
// import { ColorModeComponent, ColorThemeComponent } from '../components';
//
// @Component({
//   selector: 'pal-settings-menu',
//   templateUrl: './settings-menu.component.html',
//   styleUrl: './settings-menu.component.scss',
//   imports: [
//     MatIcon,
//     MatMenu,
//     MatMenuContent,
//     MatMenuTrigger,
//     MatListItem,
//     MatListItemIcon,
//     MatListItemMeta,
//     MatListItemTitle,
//     ColorModeComponent,
//     ColorThemeComponent,
//   ],
// })
// export class SettingsMenuComponent {
//   private readonly colorPaletteStore = inject(ColorPaletteStoreService);
//
//   protected readonly isMobile = inject(BreakpointService).isMobile;
//
//   protected readonly colorMode = this.colorPaletteStore.colorMode;
//   protected readonly colorTheme = this.colorPaletteStore.colorTheme;
//
//   protected updateColorMode(mode: ColorModeType): void {
//     this.colorPaletteStore.updateMode(mode);
//   }
//
//   protected updateColorTheme(theme: string): void {
//     this.colorPaletteStore.updateTheme(theme);
//   }
// }
