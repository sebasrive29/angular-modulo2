import { createAction, props } from '@ngrx/store';

// Interfaz del item con contadores de votos
export interface ItemVoto {
  id: number;
  titulo: string;
  descripcion: string;
  votosPositivos: number;
  votosNegativos: number;
}

// Action para agregar un nuevo ítem al listado - requisito 9
export const agregarItem = createAction(
  '[Items] Agregar Item',
  props<{ item: ItemVoto }>()
);

// Action para eliminar un ítem del listado - requisito 9
export const eliminarItem = createAction(
  '[Items] Eliminar Item',
  props<{ id: number }>()
);

// Action para votar positivo sobre un ítem - requisito 10
export const votarPositivo = createAction(
  '[Items] Votar Positivo',
  props<{ id: number }>()
);

// Action para votar negativo sobre un ítem - requisito 10
export const votarNegativo = createAction(
  '[Items] Votar Negativo',
  props<{ id: number }>()
);
