import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Carrito } from '../../components/carrito/carrito';
import { PedidoConfirmado } from '../../models/sabor.model';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-pedido',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe, RouterLink, Carrito],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido {
  private readonly fb = inject(FormBuilder);
  protected readonly carrito = inject(CarritoService);

  protected readonly formulario = this.fb.nonNullable.group({
    nombre: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/),
      ],
    ],
    telefono: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{7,10}$/),
      ],
    ],
  });

  protected readonly pedidoConfirmado = signal<PedidoConfirmado | null>(null);
  protected readonly errorCarritoVacio = signal<boolean>(false);

  protected get nombreControl() {
    return this.formulario.controls.nombre;
  }

  protected get telefonoControl() {
    return this.formulario.controls.telefono;
  }

  protected confirmarPedido(): void {
    this.errorCarritoVacio.set(false);

    if (this.carrito.estaVacio()) {
      this.errorCarritoVacio.set(true);
      return;
    }

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const { nombre, telefono } = this.formulario.getRawValue();
    const codigoAleatorio = `MAL-${Math.floor(1000 + Math.random() * 9000)}`;

    this.pedidoConfirmado.set({
      codigo: codigoAleatorio,
      cliente: {
        nombre: nombre.trim(),
        telefono: telefono.trim(),
      },
      items: [...this.carrito.items()],
      total: this.carrito.total(),
      fecha: new Date(),
    });

    this.carrito.vaciar();
    this.formulario.reset();
  }

  protected nuevoPedido(): void {
    this.pedidoConfirmado.set(null);
    this.errorCarritoVacio.set(false);
  }
}
