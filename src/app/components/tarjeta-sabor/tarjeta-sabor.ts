import { Component, input, output } from '@angular/core';

// Componente TarjetaSabor: recibe nombre, precio e imagen por input()
@Component({
  selector: 'app-tarjeta-sabor',
  templateUrl: './tarjeta-sabor.html',
  styleUrl: './tarjeta-sabor.css',
})
export class TarjetaSabor {
  nombre = input.required<string>();
  precio = input.required<number>();
  imagen = input.required<string>();

  // Evento que avisa al componente padre al pulsar «Agregar»
  agregar = output<void>();
}
