import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';

// Componente Carrito: muestra cantidades, permite quitar y calcula el total
@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  carrito = inject(CarritoService);
  mostrarEnlacePedido = input<boolean>(false);
}
