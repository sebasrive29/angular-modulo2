import { Component } from '@angular/core';
import { ListaVotosComponent } from '../../components/lista-votos/lista-votos.component';

// Página de inicio - contiene el componente principal
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ListaVotosComponent],
  template: `
    <app-lista-votos></app-lista-votos>
  `
})
export class HomeComponent {}
