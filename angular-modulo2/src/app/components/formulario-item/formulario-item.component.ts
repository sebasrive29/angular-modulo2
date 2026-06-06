import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { sinEspaciosExtremos } from '../../validadores/sin-espacios.validator';

// Interfaz del dato que emite este componente hacia el padre
export interface DatosNuevoItem {
  titulo: string;
  descripcion: string;
}

// Componente hijo con formulario reactivo - requisitos 4, 5, 7, 8
@Component({
  selector: 'app-formulario-item',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-success text-white">
        <h5 class="mb-0">➕ Agregar nuevo ítem</h5>
      </div>
      <div class="card-body">

        <!-- Formulario vinculado al formGroup - requisito 5 -->
        <form [formGroup]="formulario" (ngSubmit)="enviarFormulario()">

          <!-- Campo título con validación required + personalizada - requisito 7 -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Título <span class="text-danger">*</span></label>
            <input
              type="text"
              class="form-control"
              [class.is-invalid]="campoInvalido('titulo')"
              formControlName="titulo"
              placeholder="Ej: Angular es increíble"
            />

            <!-- Mensajes de error con ngIf y hasError - requisito 8 -->
            <div class="invalid-feedback d-block" *ngIf="campoInvalido('titulo')">
              <span *ngIf="formulario.get('titulo')?.hasError('required')">
                ⚠️ El título es obligatorio.
              </span>
              <span *ngIf="formulario.get('titulo')?.hasError('tieneEspaciosExtremos')">
                ⚠️ El título no puede empezar ni terminar con espacios.
              </span>
              <span *ngIf="formulario.get('titulo')?.hasError('longitudInsuficiente')">
                ⚠️ El título debe tener al menos
                {{ formulario.get('titulo')?.getError('longitudInsuficiente')?.requerido }}
                caracteres.
              </span>
            </div>
          </div>

          <!-- Campo descripción con validación required - requisito 4 y 5 -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Descripción <span class="text-danger">*</span></label>
            <input
              type="text"
              class="form-control"
              [class.is-invalid]="campoInvalido('descripcion')"
              formControlName="descripcion"
              placeholder="Ej: Un framework moderno para SPAs"
            />

            <!-- Mensajes de error con ngIf y hasError - requisito 8 -->
            <div class="invalid-feedback d-block" *ngIf="campoInvalido('descripcion')">
              <span *ngIf="formulario.get('descripcion')?.hasError('required')">
                ⚠️ La descripción es obligatoria.
              </span>
              <span *ngIf="formulario.get('descripcion')?.hasError('minlength')">
                ⚠️ La descripción debe tener al menos 10 caracteres.
              </span>
            </div>
          </div>

          <button type="submit" class="btn btn-success w-100" [disabled]="formulario.invalid">
            Agregar al listado
          </button>
        </form>

      </div>
    </div>
  `
})
export class FormularioItemComponent implements OnInit {

  // @Output con EventEmitter para comunicar al componente padre - requisito 1
  @Output() itemAgregado = new EventEmitter<DatosNuevoItem>();

  // FormGroup que se construye con FormBuilder - requisito 4
  formulario!: FormGroup;

  // Inyectamos FormBuilder en el constructor - requisito 4
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Configuramos el formGroup con FormBuilder y al menos 2 controles - requisito 4
    this.formulario = this.fb.group({
      // Campo título: requerido + validador personalizado con parámetro de longitud mínima 5
      titulo: ['', [
        Validators.required,
        sinEspaciosExtremos(5)   // validación personalizada y parametrizable - requisito 7
      ]],
      // Campo descripción: requerido + longitud mínima de 10 caracteres
      descripcion: ['', [
        Validators.required,
        Validators.minLength(10)
      ]]
    });
  }

  // Verifica si mostrar error en un campo (fue tocado y tiene error)
  campoInvalido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!(control?.invalid && control?.touched);
  }

  enviarFormulario(): void {
    if (this.formulario.invalid) return;

    const datos: DatosNuevoItem = {
      titulo: this.formulario.value.titulo.trim(),
      descripcion: this.formulario.value.descripcion.trim()
    };

    // Emitimos el evento hacia el componente padre - requisito 1
    this.itemAgregado.emit(datos);

    // Reseteamos el formulario
    this.formulario.reset();
  }
}
