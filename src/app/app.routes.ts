import { Routes } from '@angular/router';
import { Carta } from './pages/carta/carta';
import { Inicio } from './pages/inicio/inicio';
import { Pedido } from './pages/pedido/pedido';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio · Heladería Malecón' },
  { path: 'carta', component: Carta, title: 'Carta · Heladería Malecón' },
  { path: 'pedido', component: Pedido, title: 'Pedido · Heladería Malecón' },
  { path: '**', redirectTo: '' },
];
