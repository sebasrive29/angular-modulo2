# Angular Módulo 2 - Redux, Formularios Reactivos y Routing

SPA con Angular 17, NgRx (Redux), formularios reactivos con validaciones personalizadas, sistema de rutas y comunicación entre componentes con EventEmitter.

## Requisitos cubiertos

1. ✅ `@Output` con `EventEmitter` en `FormularioItemComponent` → emite `itemAgregado`
2. ✅ Rutas en `app.routes.ts`: `path: ''` con `redirectTo`, `path: 'home'` con `component`
3. ✅ `<router-outlet>` en `app.component.html` como enrutador raíz
4. ✅ `FormBuilder` en constructor de `FormularioItemComponent` configura el `FormGroup` con 2+ controles
5. ✅ `formControlName="titulo"` y `formControlName="descripcion"` vinculados a `input type="text"`
6. ✅ `ListaVotosComponent` (padre) contiene `<app-formulario-item (itemAgregado)="recibirNuevoItem($event)">` 
7. ✅ Validador personalizado `sinEspaciosExtremos(5)` en `/validadores/sin-espacios.validator.ts`
8. ✅ `*ngIf` con `hasError('required')`, `hasError('tieneEspaciosExtremos')`, `hasError('minlength')`
9. ✅ Reducer con actions `agregarItem` y `eliminarItem` en `items.reducer.ts`
10. ✅ Actions `votarPositivo` y `votarNegativo` con contador individual por ítem vía NgRx

## Estructura del proyecto

```
src/app/
├── components/
│   ├── formulario-item/    → hijo con @Output, FormBuilder, validaciones
│   └── lista-votos/        → padre con Redux, recibe EventEmitter
├── pages/
│   ├── home/               → página principal
│   └── about/              → página secundaria
├── store/
│   ├── items.actions.ts    → 4 actions (agregar, eliminar, votarPos, votarNeg)
│   ├── items.reducer.ts    → reducer principal
│   └── items.selectors.ts  → selector del store
├── validadores/
│   └── sin-espacios.validator.ts  → validador parametrizable
├── app.component.html      → navbar + <router-outlet>
├── app.component.ts
├── app.config.ts           → provideStore + provideRouter
└── app.routes.ts           → rutas con redirect y component
```

## Instalación y ejecución

```bash
npm install
ng serve
```

Abrir en `http://localhost:4200`
