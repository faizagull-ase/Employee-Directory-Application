import {
  ApplicationConfig
} from '@angular/core';

import {
  provideRouter,
  withInMemoryScrolling
} from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { requestInterceptor } from './interceptors/request';
import { loggingInterceptor } from './interceptors/logging';

export const appConfig: ApplicationConfig = {

  providers: [

    provideRouter(
      routes,

      withInMemoryScrolling({
        anchorScrolling: 'enabled'
      })

    ),
    provideHttpClient(withInterceptors([requestInterceptor, loggingInterceptor]))

  ]

};
