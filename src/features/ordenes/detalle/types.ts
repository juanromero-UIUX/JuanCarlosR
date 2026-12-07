import type { StatusTagTone } from '../../../components/ds';

export type Articulo = {
  id: string;
  nombre: string;
  sku: string;
  imagen: string;
  /** Tag sobre la imagen, p. ej. "Bueno". */
  condicion: string;
  precio: number;
  precioOriginal?: number;
  descuento?: string;
  ubicacion: string;
};

/** Un grupo de artículos que comparten forma de entrega y fecha límite. */
export type Entrega = {
  id: string;
  tipo: 'envio' | 'recoleccion';
  /** Dirección de envío o sucursal de recolección. */
  lugar: string;
  /** "Estándar", "Express", "En sucursal"… */
  modalidad: string;
  transaccion: 'Compra';
  fechaLimite: string;
  /** Pasó la fecha límite de envío o recolección. */
  vencida?: { hace: string };
  articulos: Articulo[];
};

export type DetalleOrden = {
  id: string;
  canal: string;
  estado: { label: string; tono: Exclude<StatusTagTone, 'neutral'> };
  fechaSolicitud: string;
  acciones: { pendientes: number; enviados: number; completados: number };
  cliente: {
    nombre: string;
    cuentaMarketplace: boolean;
    calificacion: string;
    ine: string;
    correo: string;
    telefono: string;
    oficina: string;
    casa: string;
    metodoPago: string;
  };
  pago: {
    subtotal: number;
    envio: number;
    iva: number;
    ieps: number;
    descuentos: number;
    total: number;
    comision: number;
    montoLiberar: number;
  };
  entregas: Entrega[];
};
