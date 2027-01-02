import { Component } from '@angular/core';
import { MatAccordion } from '@angular/material/expansion';
import { HeaderTitleSlotDirective } from '@app/common/directives';
import { TranslocoPipe } from '@jsverse/transloco';
import { LangsPanelComponent, ThemePanelComponent } from '../components';

@Component({
  selector: 'pal-settings-shell',
  templateUrl: './settings-shell.component.html',
  imports: [
    TranslocoPipe,
    MatAccordion,
    ThemePanelComponent,
    LangsPanelComponent,
    HeaderTitleSlotDirective,
  ],
})
export class SettingsShellComponent {}
