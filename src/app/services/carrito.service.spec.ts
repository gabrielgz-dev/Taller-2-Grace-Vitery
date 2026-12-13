import { TestBed } from '@angular/core/testing';
import { CarritoService } from './carrito.service';
import { Sabor } from '../models/sabor.model';

describe('CarritoService', () => {
  let servicio: CarritoService;

  const mora: Sabor = { id: 1, nombre: 'Mora', precio: 1.5, imagen: 'mora.jpg' };
  const chocolate: Sabor = { id: 3, nombre: 'Chocolate', precio: 2.0, imagen: 'chocolate.jpg' };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    servicio = TestBed.inject(CarritoService);
  });

  it('debe iniciar vacío con total 0', () => {
    expect(servicio.estaVacio()).toBe(true);
    expect(servicio.cantidadTotal()).toBe(0);
    expect(servicio.total()).toBe(0);
  });

  it('debe sumar cantidades y calcular el total con computed', () => {
    servicio.agregar(mora);
    servicio.agregar(mora);
    servicio.agregar(chocolate);

    expect(servicio.estaVacio()).toBe(false);
    expect(servicio.cantidadTotal()).toBe(3);
    expect(servicio.total()).toBe(5.0);
  });

  it('debe decrementar y quitar productos correctamente', () => {
    servicio.agregar(mora);
    servicio.agregar(mora);
    servicio.agregar(chocolate);

    servicio.decrementar(mora.id);
    expect(servicio.cantidadTotal()).toBe(2);
    expect(servicio.total()).toBe(3.5);

    servicio.quitar(chocolate.id);
    expect(servicio.cantidadTotal()).toBe(1);
    expect(servicio.total()).toBe(1.5);

    servicio.vaciar();
    expect(servicio.estaVacio()).toBe(true);
    expect(servicio.total()).toBe(0);
  });
});
