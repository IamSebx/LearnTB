import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ConceptosBasicos } from './components/conceptos-basicos/conceptos-basicos';
import { Diagnostico } from './components/diagnostico/diagnostico';
import { Tratamiento } from './components/tratamiento/tratamiento';
import { Prevencion } from './components/prevencion/prevencion';
import { AsistenteIaComponent } from './components/asistente-ia/asistente-ia';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'conceptos-basicos', component: ConceptosBasicos },
  { path: 'diagnostico', component: Diagnostico },
  { path: 'tratamiento', component: Tratamiento },
  { path: 'prevencion', component: Prevencion },
  { path: 'asistente-ia', component: AsistenteIaComponent },
  { path: '**', redirectTo: '' }
];
