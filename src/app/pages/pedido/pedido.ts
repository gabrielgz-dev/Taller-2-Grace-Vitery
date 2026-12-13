import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Carrito } from '../../components/carrito/carrito';
import { PedidoConfirmado } from '../../models/sabor.model';
import { CarritoService } from '../../services/carrito.service';

// Página Pedido (/pedido): carrito y formulario controlado con validación
@Component({
  selector: 'app-pedido',
  imports: [ReactiveFormsModule, RouterLink, Carrito],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido {
  private readonly constructorFormulario = inject(FormBuilder);
  carrito = inject(CarritoService);

  formulario = this.constructorFormulario.nonNullable.group({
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

  pedidoConfirmado = signal<PedidoConfirmado | null>(null);
  errorCarritoVacio = signal<boolean>(false);

  get campoNombre() {
    return this.formulario.controls.nombre;
  }

  get campoTelefono() {
    return this.formulario.controls.telefono;
  }

  confirmarPedido(): void {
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

    this.pedidoConfirmado.set({
      cliente: {
        nombre: nombre.trim(),
        telefono: telefono.trim(),
      },
      elementos: [...this.carrito.carrito()],
      total: this.carrito.total(),
    });

    this.carrito.vaciar();
    this.formulario.reset();
  }

  nuevoPedido(): void {
    this.pedidoConfirmado.set(null);
    this.errorCarritoVacio.set(false);
  }
}
