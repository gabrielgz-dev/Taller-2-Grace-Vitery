import { CurrencyPipe } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-tarjeta-sabor',
  imports: [CurrencyPipe],
  templateUrl: './tarjeta-sabor.html',
  styleUrl: './tarjeta-sabor.css',
})
export class TarjetaSabor {
  readonly nombre = input.required<string>();
  readonly precio = input.required<number>();
  readonly imagen = input.required<string>();
  readonly descripcion = input<string>('');
  readonly categoria = input<string>('');

  readonly agregar = output<void>();

  protected readonly recienAgregado = signal(false);

  protected onAgregar(): void {
    this.agregar.emit();
    this.recienAgregado.set(true);
    setTimeout(() => this.recienAgregado.set(false), 700);
  }
}
