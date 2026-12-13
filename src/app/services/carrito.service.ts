import { Injectable, computed, signal } from '@angular/core';
import { ItemCarrito, Sabor } from '../models/sabor.model';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private readonly _items = signal<ItemCarrito[]>([]);

  readonly items = this._items.asReadonly();

  readonly cantidadTotal = computed(() =>
    this._items().reduce((acumulado, item) => acumulado + item.cantidad, 0)
  );

  readonly total = computed(() =>
    this._items().reduce((acumulado, item) => acumulado + item.sabor.precio * item.cantidad, 0)
  );

  readonly estaVacio = computed(() => this._items().length === 0);

  agregar(sabor: Sabor): void {
    this._items.update((actuales) => {
      const existente = actuales.find((item) => item.sabor.id === sabor.id);
      if (existente) {
        return actuales.map((item) =>
          item.sabor.id === sabor.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...actuales, { sabor, cantidad: 1 }];
    });
  }

  decrementar(saborId: number): void {
    this._items.update((actuales) =>
      actuales
        .map((item) =>
          item.sabor.id === saborId
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  quitar(saborId: number): void {
    this._items.update((actuales) =>
      actuales.filter((item) => item.sabor.id !== saborId)
    );
  }

  vaciar(): void {
    this._items.set([]);
  }
}
