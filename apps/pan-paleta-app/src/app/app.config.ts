import { provideHttpClient } from '@angular/common/http';
import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideEventStopPlugin } from '@libs/plugins';
import { provideSvgIcons } from '@libs/svg';
import { provideTranslocoConfig, provideTranslocoLocalStorage } from '@libs/transloco';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes, withViewTransitions({ skipInitialTransition: true })),
    provideSvgIcons(),
    provideEventStopPlugin(),
    provideTranslocoConfig(),
    provideTranslocoLocalStorage(),
  ],
};
