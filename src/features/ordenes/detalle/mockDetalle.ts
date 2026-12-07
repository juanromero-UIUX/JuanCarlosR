/**
 * Datos de ejemplo tomados de Figma "Detalle de la orden" (3129:42242 / 3437:5297).
 * La orden 3B6-754W simula fechas límite vencidas (envío y recolección).
 */
import laptop from '../../../assets/img/laptop.jpg';
import consola from '../../../assets/img/switch.jpg';
import type { Orden } from '../types';
import type { Articulo, DetalleOrden, Entrega } from './types';

const switch2: Articulo = {
  id: 'switch-2',
  nombre: 'Consola Nintendo Switch 2 2056gb',
  sku: 'A7B3K9X2LM5Q8',
  imagen: consola,
  condicion: 'Bueno',
  precio: 4350,
  precioOriginal: 5350,
  descuento: '-20%',
  ubicacion: 'E01 | Bóveda | F1 | C2.',
};

const alienware: Articulo = {
  id: 'alienware-m15',
  nombre: "Laptop Gamer Dell Alienware M15 R7 Core i7-12700H 16GB 1TB SSD RTX 3070 Ti 8GB 15.6'' FHD 165Hz",
  sku: 'B4C8D2F6H1J9K',
  imagen: laptop,
  condicion: 'Bueno',
  precio: 4350,
  precioOriginal: 5400,
  descuento: '-20%',
  ubicacion: 'E01 | Bóveda | F1 | C3.',
};

const direccion = 'Peyote 10 Infonavit iztacalco , Iztacalco 08900 CDMX';
const sucursal = 'Sucursal Coyoacán, Londres 247, Del Carmen, 04100 CDMX';

const base: Omit<DetalleOrden, 'id' | 'canal' | 'estado' | 'acciones' | 'entregas'> = {
  fechaSolicitud: '02/12/2026',
  cliente: {
    nombre: 'Carlos Torres',
    cuentaMarketplace: true,
    calificacion: 'Excelente',
    ine: '0747116375842',
    correo: 'afernandez@ejemplo.com',
    telefono: '+52 55 1784 0623',
    oficina: 'Londres 247, Del Carmen, Coyoacán, 04100 CDMX',
    casa: 'Iztacalco CP 08900, Infonavit iztacalco, CDMX',
    metodoPago: 'Débito',
  },
  pago: {
    subtotal: 10000,
    envio: 350,
    iva: 0,
    ieps: 0,
    descuentos: -1650,
    total: 8700,
    comision: -350,
    montoLiberar: 8350,
  },
};

const enTiempo: Entrega = {
  id: 'e1',
  tipo: 'envio',
  lugar: direccion,
  modalidad: 'Estándar',
  transaccion: 'Compra',
  fechaLimite: 'Martes 8 Diciembre, 4:00pm',
  articulos: [switch2, alienware],
};

const vencidas: Entrega[] = [
  {
    id: 'e1',
    tipo: 'envio',
    lugar: direccion,
    modalidad: 'Estándar',
    transaccion: 'Compra',
    fechaLimite: 'Viernes 4 Diciembre, 4:00pm',
    vencida: { hace: '3 días' },
    articulos: [alienware],
  },
  {
    id: 'e2',
    tipo: 'recoleccion',
    lugar: sucursal,
    modalidad: 'En sucursal',
    transaccion: 'Compra',
    fechaLimite: 'Sábado 5 Diciembre, 6:00pm',
    vencida: { hace: '2 días' },
    articulos: [switch2],
  },
];

export function getDetalle(orden: Orden): DetalleOrden {
  const overdue = orden.id === '3B6-754W';
  const entregas = overdue ? vencidas : [enTiempo];
  return {
    ...base,
    id: orden.id,
    canal: orden.canal.toLowerCase(),
    estado: overdue ? { label: 'Listo para entregar', tono: 'warning' } : orden.estado,
    acciones: { pendientes: entregas.length, enviados: 0, completados: 0 },
    entregas,
  };
}
