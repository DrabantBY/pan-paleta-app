import { isDevMode } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { provideTranslocoPersistLang } from '@jsverse/transloco-persist-lang';
import { LANGS } from './transloco-langs.const';
import { TranslocoLoaderService } from './transoloco-loader.service';

const availableLangs: string[] = Object.values(LANGS);
const defaultLang =
  navigator.languages
    .map((lang) => new Intl.Locale(lang).language)
    .find((lang) => availableLangs.includes(lang)) ?? LANGS.EN;

export const provideTranslocoConfig = () =>
  provideTransloco({
    config: {
      availableLangs,
      defaultLang,
      reRenderOnLangChange: true,
      prodMode: !isDevMode(),
    },
    loader: TranslocoLoaderService,
  });

export const provideTranslocoLocalStorage = () =>
  provideTranslocoPersistLang({
    storage: {
      useValue: localStorage,
    },
  });
