import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppModule } from '../../app-module';
import { Formulario } from './formulario';
import { CursoService, NuevoCurso } from '../../services/curso.service';

describe('Formulario', () => {
  let component: Formulario;
  let fixture: ComponentFixture<Formulario>;
  const enviados: NuevoCurso[] = [];

  // Servicio falso: el formulario solo necesita agregar(); no se hace ninguna petición HTTP.
  const servicioFalso = {
    agregar: (datos: NuevoCurso) => enviados.push(datos),
  };

  beforeEach(async () => {
    enviados.length = 0;
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [{ provide: CursoService, useValue: servicioFalso }],
    }).compileComponents();

    fixture = TestBed.createComponent(Formulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('no envía el curso si faltan datos y muestra los errores', () => {
    component['guardar']();
    fixture.detectChanges();

    expect(enviados.length).toBe(0);
    expect(component['nombreInvalido']).toBe(true);
    expect(component['docenteInvalido']).toBe(true);
  });

  it('envía el curso con los datos ingresados y limpia el formulario', () => {
    component['nombre'] = '  Programación Móvil  ';
    component['docente'] = 'Ing. Pérez';
    component['activo'] = false;
    component['guardar']();

    expect(enviados).toEqual([{ nombre: 'Programación Móvil', docente: 'Ing. Pérez', activo: false }]);
    expect(component['nombre']).toBe('');
  });
});
