import { Component } from '@angular/core';

// Componente PiePagina: información general del local y la asignatura
@Component({
  selector: 'app-pie-pagina',
  templateUrl: './pie-pagina.html',
  styleUrl: './pie-pagina.css',
})
export class PiePagina {
  anioActual = new Date().getFullYear();
}
