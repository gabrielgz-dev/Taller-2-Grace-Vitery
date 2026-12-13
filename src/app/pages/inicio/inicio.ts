import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Página de Inicio (/)
@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {}
