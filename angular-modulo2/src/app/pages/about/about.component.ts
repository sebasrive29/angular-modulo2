import { Component } from '@angular/core';

// Página "Acerca de" - usada para demostrar el sistema de rutas
@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="container py-5 text-center">
      <div class="card shadow-sm mx-auto" style="max-width: 500px">
        <div class="card-body">
          <h3 class="mb-3">ℹ️ Acerca de esta app</h3>
          <p class="text-muted">
            Aplicación SPA construida con Angular 17, NgRx (Redux) y Bootstrap 5.
          </p>
          <p class="text-muted">
            Módulo 2 del curso Angular en Coursera.
          </p>
        </div>
      </div>
    </div>
  `
})
export class AboutComponent {}
