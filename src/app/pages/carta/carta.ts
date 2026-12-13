import { Component, inject, signal } from '@angular/core';
import { Carrito } from '../../components/carrito/carrito';
import { TarjetaSabor } from '../../components/tarjeta-sabor/tarjeta-sabor';
import { Sabor } from '../../models/sabor.model';
import { CarritoService } from '../../services/carrito.service';
import { SaboresService } from '../../services/sabores.service';

// Página Carta (/carta): carga sabores desde public/sabores.json con HttpClient
@Component({
  selector: 'app-carta',
  imports: [TarjetaSabor, Carrito],
  templateUrl: './carta.html',
  styleUrl: './carta.css',
})
export class Carta {
  private readonly servicioSabores = inject(SaboresService);
  carrito = inject(CarritoService);

  sabores = signal<Sabor[]>([]);
  cargando = signal<boolean>(true);
  error = signal<boolean>(false);

  constructor() {
    this.cargarCarta();
  }

  cargarCarta(): void {
    this.cargando.set(true);
    this.error.set(false);

    this.servicioSabores.obtenerSabores().subscribe({
      next: (datos) => {
        this.sabores.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }
}
