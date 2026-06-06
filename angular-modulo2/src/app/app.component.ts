import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

// Componente raíz - contiene el router-outlet como enrutador raíz - requisito 3
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html'
})
export class AppComponent {
  titulo = 'Angular Módulo 2 - Redux y Formularios';
}
