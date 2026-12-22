import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideSvgIcons } from '@libs/svg';
import { appRoutes } from './app.routes';
import { provideEventStopPlugin } from './common/plugins';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes, withViewTransitions({ skipInitialTransition: true })),
    provideSvgIcons(),
    provideEventStopPlugin(),
  ],
};
