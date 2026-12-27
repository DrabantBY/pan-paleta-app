import { Component } from '@angular/core';
import { MatAccordion } from '@angular/material/expansion';
import { TranslocoPipe } from '@jsverse/transloco';
import { HeaderTitleSlotDirective } from '../../../common/directives';
import { LangsPanelComponent, ThemePanelComponent } from '../components';

@Component({
  selector: 'pal-settings-shel',
  templateUrl: './settings-shell.component.html',
  styleUrl: './settings-shell.component.scss',
  imports: [
    TranslocoPipe,
    MatAccordion,
    ThemePanelComponent,
    LangsPanelComponent,
    HeaderTitleSlotDirective,
  ],
})
export class SettingsShellComponent {}
