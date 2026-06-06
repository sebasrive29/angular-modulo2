import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { routes } from './app.routes';
import { itemsReducer } from './store/items.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    // Proveemos el router con las rutas definidas
    provideRouter(routes),
    // Registramos el store de NgRx con el reducer de items - Redux
    provideStore({ items: itemsReducer })
  ]
};
