import { Component, inject } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { LANGS, type LangsType } from '@libs/transloco';
import type { ToggleListItemData } from '../../../../common/types';
import { ExpandPanelComponent, ToggleListComponent } from '../../../../common/ui';

@Component({
  selector: 'pal-langs-panel',
  templateUrl: './langs-panel.component.html',
  imports: [ExpandPanelComponent, ToggleListComponent, TranslocoPipe],
})
export class LangsPanelComponent {
  private readonly transloco = inject(TranslocoService);

  protected readonly langsList: ToggleListItemData<LangsType>[] = Object.values(LANGS).map(
    (lang) => ({
      label: `language.${lang}`,
      icon: lang,
      value: lang,
    }),
  );

  protected readonly currentLang = this.transloco.activeLang;

  protected updateLang(lang: string): void {
    this.transloco.setActiveLang(lang);
  }
}
