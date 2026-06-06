import { createReducer, on } from '@ngrx/store';
import { ItemVoto, agregarItem, eliminarItem, votarPositivo, votarNegativo } from './items.actions';

// Estado inicial con algunos ítems de ejemplo
export const estadoInicial: ItemVoto[] = [
  { id: 1, titulo: 'Angular es genial', descripcion: 'Framework moderno de Google', votosPositivos: 5, votosNegativos: 1 },
  { id: 2, titulo: 'NgRx simplifica el estado', descripcion: 'Manejo de estado con Redux en Angular', votosPositivos: 3, votosNegativos: 2 },
  { id: 3, titulo: 'Bootstrap facilita los estilos', descripcion: 'CSS framework muy popular', votosPositivos: 7, votosNegativos: 0 }
];

// Reducer principal que maneja todas las acciones - requisito 9 y 10
export const itemsReducer = createReducer(
  estadoInicial,

  // Maneja el agregado de un nuevo ítem - requisito 9
  on(agregarItem, (estado, { item }) => [...estado, item]),

  // Maneja el borrado de un ítem por su id - requisito 9
  on(eliminarItem, (estado, { id }) =>
    estado.filter(item => item.id !== id)
  ),

  // Incrementa votos positivos del ítem - requisito 10
  on(votarPositivo, (estado, { id }) =>
    estado.map(item =>
      item.id === id
        ? { ...item, votosPositivos: item.votosPositivos + 1 }
        : item
    )
  ),

  // Incrementa votos negativos del ítem - requisito 10
  on(votarNegativo, (estado, { id }) =>
    estado.map(item =>
      item.id === id
        ? { ...item, votosNegativos: item.votosNegativos + 1 }
        : item
    )
  )
);
