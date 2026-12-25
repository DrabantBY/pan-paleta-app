import { isDevMode } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { LANGS } from './transloco-langs.const';
import { TranslocoLoaderService } from './transoloco-loader.service';

export const provideTranslocoConfig = () =>
  provideTransloco({
    config: {
      availableLangs: Object.values(LANGS),
      defaultLang: LANGS.EN,
      reRenderOnLangChange: true,
      prodMode: !isDevMode(),
    },
    loader: TranslocoLoaderService,
  });
