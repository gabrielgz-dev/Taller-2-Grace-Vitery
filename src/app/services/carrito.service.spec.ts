import { TestBed } from '@angular/core/testing';
import { CarritoService } from './carrito.service';
import { Sabor } from '../models/sabor.model';

describe('CarritoService', () => {
  let service: CarritoService;

  const mora: Sabor = { id: 1, nombre: 'Mora', precio: 1.5, imagen: 'mora.jpg' };
  const chocolate: Sabor = { id: 3, nombre: 'Chocolate', precio: 2.0, imagen: 'chocolate.jpg' };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarritoService);
  });

  it('debe iniciar vacío con total 0', () => {
    expect(service.estaVacio()).toBe(true);
    expect(service.cantidadTotal()).toBe(0);
    expect(service.total()).toBe(0);
  });

  it('debe sumar cantidades y calcular el total con computed', () => {
    service.agregar(mora);
    service.agregar(mora);
    service.agregar(chocolate);

    expect(service.estaVacio()).toBe(false);
    expect(service.cantidadTotal()).toBe(3);
    expect(service.total()).toBe(5.0);
  });

  it('debe decrementar y quitar productos correctamente', () => {
    service.agregar(mora);
    service.agregar(mora);
    service.agregar(chocolate);

    service.decrementar(mora.id);
    expect(service.cantidadTotal()).toBe(2);
    expect(service.total()).toBe(3.5);

    service.quitar(chocolate.id);
    expect(service.cantidadTotal()).toBe(1);
    expect(service.total()).toBe(1.5);

    service.vaciar();
    expect(service.estaVacio()).toBe(true);
    expect(service.total()).toBe(0);
  });
});
