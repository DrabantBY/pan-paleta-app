import { Component, inject } from '@angular/core';
import type { ToggleListItemData } from '@app/common/types';
import { ExpandPanelComponent, ToggleListComponent } from '@app/common/ui';
import { TranslocoService } from '@jsverse/transloco';
import { LANGS, type LangsType } from '@libs/transloco';

@Component({
  selector: 'pal-langs-panel',
  templateUrl: './langs-panel.component.html',
  imports: [ExpandPanelComponent, ToggleListComponent],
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
