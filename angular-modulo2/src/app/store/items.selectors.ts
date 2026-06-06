import { createFeatureSelector } from '@ngrx/store';
import { ItemVoto } from './items.actions';

// Selector para obtener toda la lista de ítems del store
export const selectItems = createFeatureSelector<ItemVoto[]>('items');
