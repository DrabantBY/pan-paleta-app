import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideSvgIcons } from '@libs/svg';
import { provideNgtRenderer } from 'angular-three/dom';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    provideSvgIcons(),
    provideNgtRenderer(),
  ],
};
