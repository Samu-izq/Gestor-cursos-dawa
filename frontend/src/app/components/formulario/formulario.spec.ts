import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Formulario } from './formulario';
import { CursoService } from '../../services/curso.service';

describe('Formulario', () => {
  let component: Formulario;
  let fixture: ComponentFixture<Formulario>;
  let servicio: CursoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Formulario],
      imports: [FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(Formulario);
    component = fixture.componentInstance;
    servicio = TestBed.inject(CursoService);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('no agrega un curso si faltan datos y muestra los errores', () => {
    const antes = servicio.cursos().length;
    component['guardar']();
    fixture.detectChanges();

    expect(servicio.cursos().length).toBe(antes);
    expect(component['nombreInvalido']).toBe(true);
    expect(component['docenteInvalido']).toBe(true);
  });

  it('agrega el curso con los datos ingresados y limpia el formulario', () => {
    const antes = servicio.cursos().length;
    component['nombre'] = '  Programación Móvil  ';
    component['docente'] = 'Ing. Pérez';
    component['activo'] = false;
    component['guardar']();

    const cursos = servicio.cursos();
    expect(cursos.length).toBe(antes + 1);
    expect(cursos[cursos.length - 1]).toEqual(
      expect.objectContaining({ nombre: 'Programación Móvil', docente: 'Ing. Pérez', activo: false })
    );
    expect(component['nombre']).toBe('');
  });
});
