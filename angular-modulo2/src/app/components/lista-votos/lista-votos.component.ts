import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ItemVoto, agregarItem, eliminarItem, votarPositivo, votarNegativo } from '../../store/items.actions';
import { selectItems } from '../../store/items.selectors';
import { FormularioItemComponent, DatosNuevoItem } from '../formulario-item/formulario-item.component';

// Componente padre que contiene el formulario hijo y el listado con votos
// Requisitos: 6 (Output del hijo), 9 y 10 (Redux)
@Component({
  selector: 'app-lista-votos',
  standalone: true,
  imports: [NgFor, NgIf, AsyncPipe, FormularioItemComponent],
  template: `
    <div class="container py-4">
      <h2 class="mb-4 text-center">🗳️ Sistema de Votación</h2>

      <div class="row">
        <!-- Columna del formulario hijo -->
        <div class="col-md-4 mb-4">

          <!-- Componente hijo - escuchamos su evento @Output con (itemAgregado) - requisito 6 -->
          <app-formulario-item
            (itemAgregado)="recibirNuevoItem($event)"
          ></app-formulario-item>

          <!-- Info de cuántos ítems hay -->
          <div class="alert alert-secondary mt-3" *ngIf="(items$ | async) as lista">
            Total ítems en el store: <strong>{{ lista.length }}</strong>
          </div>
        </div>

        <!-- Columna del listado con votos - Redux - requisito 10 -->
        <div class="col-md-8">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">📋 Listado de ítems con votos</h5>
            </div>
            <div class="card-body p-0">

              <div *ngIf="(items$ | async) as lista">

                <!-- Mensaje si no hay ítems -->
                <p *ngIf="lista.length === 0" class="text-muted text-center py-4">
                  No hay ítems. ¡Agrega uno desde el formulario!
                </p>

                <!-- Lista de ítems con votos individuales - requisito 10 -->
                <div *ngFor="let item of lista" class="border-bottom p-3">
                  <div class="d-flex justify-content-between align-items-start">

                    <div class="flex-grow-1">
                      <h6 class="mb-1 fw-bold">{{ item.titulo }}</h6>
                      <p class="text-muted small mb-2">{{ item.descripcion }}</p>

                      <!-- Botones de voto con sus contadores individuales - requisito 10 -->
                      <div class="d-flex gap-2 align-items-center">
                        <button
                          class="btn btn-sm btn-outline-success"
                          (click)="darVotoPositivo(item.id)"
                        >
                          👍 {{ item.votosPositivos }}
                        </button>
                        <button
                          class="btn btn-sm btn-outline-danger"
                          (click)="darVotoNegativo(item.id)"
                        >
                          👎 {{ item.votosNegativos }}
                        </button>
                        <span class="badge bg-light text-dark border ms-2">
                          Neto: {{ item.votosPositivos - item.votosNegativos }}
                        </span>
                      </div>
                    </div>

                    <!-- Botón eliminar - despacha action de Redux - requisito 9 -->
                    <button
                      class="btn btn-sm btn-outline-secondary ms-3"
                      (click)="borrarItem(item.id)"
                      title="Eliminar ítem"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ListaVotosComponent implements OnInit {

  // Observable que viene del store de NgRx
  items$!: Observable<ItemVoto[]>;

  // Contador para generar IDs únicos
  private contadorId: number = 100;

  constructor(private store: Store) {}

  ngOnInit(): void {
    // Suscribimos el observable al selector del store
    this.items$ = this.store.select(selectItems);
  }

  // Recibe el evento emitido por el componente hijo (EventEmitter @Output) - requisito 6
  recibirNuevoItem(datos: DatosNuevoItem): void {
    this.contadorId++;

    const nuevoItem: ItemVoto = {
      id: this.contadorId,
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      votosPositivos: 0,
      votosNegativos: 0
    };

    // Despachamos la action de agregar al store Redux - requisito 9
    this.store.dispatch(agregarItem({ item: nuevoItem }));
  }

  // Despacha la action de voto positivo - requisito 10
  darVotoPositivo(id: number): void {
    this.store.dispatch(votarPositivo({ id }));
  }

  // Despacha la action de voto negativo - requisito 10
  darVotoNegativo(id: number): void {
    this.store.dispatch(votarNegativo({ id }));
  }

  // Despacha la action de borrar - requisito 9
  borrarItem(id: number): void {
    this.store.dispatch(eliminarItem({ id }));
  }
}
