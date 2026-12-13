import { Injectable, computed, signal } from '@angular/core';
import { ElementoCarrito, Sabor } from '../models/sabor.model';

// Servicio del carrito compartido entre todas las páginas
@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  // Signal: lista de sabores elegidos con su cantidad
  carrito = signal<ElementoCarrito[]>([]);

  // Computed: cantidad total de porciones en el carrito
  cantidadTotal = computed(() =>
    this.carrito().reduce((suma, elemento) => suma + elemento.cantidad, 0)
  );

  // Computed: calcula el total a pagar cada vez que cambia el carrito
  total = computed(() =>
    this.carrito().reduce(
      (suma, elemento) => suma + elemento.sabor.precio * elemento.cantidad,
      0
    )
  );

  // Indica si el carrito está vacío
  estaVacio = computed(() => this.carrito().length === 0);

  // Suma 1 si el sabor ya existe, o lo agrega por primera vez
  agregar(sabor: Sabor): void {
    this.carrito.update((lista) => {
      const existente = lista.find((elemento) => elemento.sabor.id === sabor.id);
      if (existente) {
        return lista.map((elemento) =>
          elemento.sabor.id === sabor.id
            ? { ...elemento, cantidad: elemento.cantidad + 1 }
            : elemento
        );
      }
      return [...lista, { sabor, cantidad: 1 }];
    });
  }

  // Resta 1 a la cantidad del sabor y lo quita si llega a 0
  decrementar(idSabor: number): void {
    this.carrito.update((lista) =>
      lista
        .map((elemento) =>
          elemento.sabor.id === idSabor
            ? { ...elemento, cantidad: elemento.cantidad - 1 }
            : elemento
        )
        .filter((elemento) => elemento.cantidad > 0)
    );
  }

  // Quita un sabor completo del carrito
  quitar(idSabor: number): void {
    this.carrito.update((lista) =>
      lista.filter((elemento) => elemento.sabor.id !== idSabor)
    );
  }

  // Vacía todo el carrito
  vaciar(): void {
    this.carrito.set([]);
  }
}
