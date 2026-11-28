import { Injectable, signal } from '@angular/core';
import { Curso } from '../models/curso';

/**
 * Estado compartido de los cursos en el frontend.
 * Los datos viven en memoria (igual que la lista del backend), así que se reinician al recargar la página.
 */
@Injectable({ providedIn: 'root' })
export class CursoService {
  private siguienteId = 4;

  readonly cursos = signal<Curso[]>([
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web Avanzado', docente: 'Ing. Guayaquil', activo: true },
    { id: 2, nombre: 'Arquitectura de Software', docente: 'Dr. Torres', activo: true },
    { id: 3, nombre: 'Administración de Base de Datos', docente: 'Ing. Mendoza', activo: false },
  ]);

  agregar(datos: Omit<Curso, 'id'>): void {
    const nuevo: Curso = { id: this.siguienteId++, ...datos };
    this.cursos.update((lista) => [...lista, nuevo]);
  }

  cambiarEstado(id: number): void {
    this.cursos.update((lista) =>
      lista.map((curso) => (curso.id === id ? { ...curso, activo: !curso.activo } : curso))
    );
  }

  eliminar(id: number): void {
    this.cursos.update((lista) => lista.filter((curso) => curso.id !== id));
  }
}
