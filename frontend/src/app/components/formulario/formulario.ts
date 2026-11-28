import { Component, inject } from '@angular/core';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-formulario',
  standalone: false,
  styleUrl: './formulario.css',
  templateUrl: './formulario.html',
})
export class Formulario {
  private readonly servicio = inject(CursoService);

  protected nombre = '';
  protected docente = '';
  protected activo = true;
  protected enviado = false;

  protected get nombreInvalido(): boolean {
    return this.enviado && this.nombre.trim() === '';
  }

  protected get docenteInvalido(): boolean {
    return this.enviado && this.docente.trim() === '';
  }

  protected guardar(): void {
    this.enviado = true;
    if (this.nombreInvalido || this.docenteInvalido) {
      return;
    }
    this.servicio.agregar({
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      activo: this.activo,
    });
    this.limpiar();
  }

  protected limpiar(): void {
    this.nombre = '';
    this.docente = '';
    this.activo = true;
    this.enviado = false;
  }
}
