import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';

// Configuración de rutas - requisito 2
// Un path con redirectTo y otro con component
export const routes: Routes = [
  // Path con redirect: la ruta vacía redirige a /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Path con component: /home carga el HomeComponent
  { path: 'home', component: HomeComponent },

  // Path con component: /about carga el AboutComponent
  { path: 'about', component: AboutComponent },

  // Ruta comodín: cualquier ruta no definida redirige a home
  { path: '**', redirectTo: 'home' }
];
