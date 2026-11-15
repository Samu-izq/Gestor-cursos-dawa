import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { Header } from './components/header/header';
import { ListaCursos } from './components/lista-cursos/lista-cursos';
import { FormularioCurso } from './components/formulario-curso/formulario-curso';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [
    App,
    Header,
    ListaCursos,
    FormularioCurso,
    Footer
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }