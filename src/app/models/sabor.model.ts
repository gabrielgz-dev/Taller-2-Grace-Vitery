export interface Sabor {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  descripcion?: string;
  categoria?: string;
}

export interface ItemCarrito {
  sabor: Sabor;
  cantidad: number;
}

export interface DatosCliente {
  nombre: string;
  telefono: string;
}

export interface PedidoConfirmado {
  codigo: string;
  cliente: DatosCliente;
  items: ItemCarrito[];
  total: number;
  fecha: Date;
}
