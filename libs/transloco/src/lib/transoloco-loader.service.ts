import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import type { Translation, TranslocoLoader } from '@jsverse/transloco';
import type { Observable } from 'rxjs';
import type { LangsType } from './transloco-langs.const';

@Service()
export class TranslocoLoaderService implements TranslocoLoader {
  private readonly http = inject(HttpClient);

  getTranslation(lang: LangsType): Observable<Translation> | Promise<Translation> {
    return this.http.get<Translation>(`./i18n/${lang}.json`);
  }
}
