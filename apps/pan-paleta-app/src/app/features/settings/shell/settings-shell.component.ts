import { Component } from '@angular/core';
import { MatAccordion } from '@angular/material/expansion';
import { HeaderTitleSlotDirective } from '../../../common/directives';
import { ThemePanelComponent } from '../components/theme-panel/theme-panel.component';

@Component({
  selector: 'pal-settings-shel',
  templateUrl: './settings-shell.component.html',
  styleUrl: './settings-shell.component.scss',
  imports: [MatAccordion, ThemePanelComponent, HeaderTitleSlotDirective],
})
export class SettingsShellComponent {}
