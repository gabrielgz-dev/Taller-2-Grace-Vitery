import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Carrito } from '../../components/carrito/carrito';
import { TarjetaSabor } from '../../components/tarjeta-sabor/tarjeta-sabor';
import { Sabor } from '../../models/sabor.model';
import { CarritoService } from '../../services/carrito.service';
import { SaboresService } from '../../services/sabores.service';

@Component({
  selector: 'app-carta',
  imports: [TarjetaSabor, Carrito],
  templateUrl: './carta.html',
  styleUrl: './carta.css',
})
export class Carta implements OnInit {
  private readonly saboresService = inject(SaboresService);
  private readonly carritoService = inject(CarritoService);

  protected readonly sabores = signal<Sabor[]>([]);
  protected readonly cargando = signal<boolean>(true);
  protected readonly error = signal<boolean>(false);
  protected readonly categoriaActiva = signal<string>('Todos');

  protected readonly categorias = computed(() => {
    const unicas = new Set(
      this.sabores()
        .map((s) => s.categoria)
        .filter((cat): cat is string => Boolean(cat))
    );
    return ['Todos', ...unicas];
  });

  protected readonly saboresFiltrados = computed(() => {
    const categoria = this.categoriaActiva();
    if (categoria === 'Todos') {
      return this.sabores();
    }
    return this.sabores().filter((s) => s.categoria === categoria);
  });

  ngOnInit(): void {
    this.cargarCarta();
  }

  protected cargarCarta(): void {
    this.cargando.set(true);
    this.error.set(false);

    this.saboresService.obtenerSabores().subscribe({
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

  protected seleccionarCategoria(categoria: string): void {
    this.categoriaActiva.set(categoria);
  }

  protected agregarAlCarrito(sabor: Sabor): void {
    this.carritoService.agregar(sabor);
  }
}
