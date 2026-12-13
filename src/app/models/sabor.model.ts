// Estructura de un sabor que llega desde public/sabores.json
export interface Sabor {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
}

// Elemento dentro del carrito con su cantidad acumulada
export interface ElementoCarrito {
  sabor: Sabor;
  cantidad: number;
}

// Datos del cliente ingresados en el formulario de pedido
export interface DatosCliente {
  nombre: string;
  telefono: string;
}

// Resumen del pedido una vez confirmado
export interface PedidoConfirmado {
  cliente: DatosCliente;
  elementos: ElementoCarrito[];
  total: number;
}
