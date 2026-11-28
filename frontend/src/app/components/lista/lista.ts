import { Component, inject } from '@angular/core';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-lista',
  standalone: false,
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  private readonly servicio = inject(CursoService);

  protected readonly cursos = this.servicio.cursos;

  protected alternarEstado(id: number): void {
    this.servicio.cambiarEstado(id);
  }

  protected eliminar(id: number): void {
    this.servicio.eliminar(id);
  }
}
