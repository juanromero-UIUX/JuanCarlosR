import { Breadcrumb, Button, DropdownMenu, Icon, StatusTag } from '../../../components/ds';
import { EntregaCard } from './EntregaCard';
import { formatMoney } from './format';
import type { DetalleOrden as Detalle } from './types';
import styles from './DetalleOrden.module.css';

type Props = {
  detalle: Detalle;
  onBack: () => void;
  onCompartir?: () => void;
  onImprimir?: () => void;
  onCancelarPago?: () => void;
};

export function DetalleOrden({ detalle, onBack, onCompartir, onImprimir, onCancelarPago }: Props) {
  const { cliente, pago } = detalle;
  const filasPago: [string, number, boolean?][] = [
    ['Sub total', pago.subtotal],
    ['Envío:', pago.envio],
    ['IVA 16%:', pago.iva],
    ['Impuestos adicionales (IEPS)', pago.ieps],
    ['Descuentos:', pago.descuentos],
    ['Total:', pago.total, true],
  ];

  return (
    <main className={styles.page}>
      <Breadcrumb items={[{ label: 'Ordenes', href: '#', onClick: onBack }, { label: 'Detalle de la orden' }]} />

      <header className={styles.header}>
        <div className={styles.headerMain}>
          <h1 className={styles.title}>Detalle de la orden</h1>
          <div className={styles.acciones}>
            <span>Acciones:</span>
            <span className={`${styles.chip} ${styles.chipInfo}`}>Acciones pendientes {detalle.acciones.pendientes}</span>
            <span className={styles.chip}>Enviados {detalle.acciones.enviados}</span>
            <span className={styles.chip}>Completados {detalle.acciones.completados}</span>
          </div>
          <dl className={styles.meta}>
            <div><dt>No. orden:</dt><dd>{detalle.id}</dd></div>
            <div><dt>Canal de venta:</dt><dd>{detalle.canal}</dd></div>
            <div><dt>Estado de la orden:</dt><dd><StatusTag tone={detalle.estado.tono}>{detalle.estado.label}</StatusTag></dd></div>
            <div><dt>Fecha de solicitud:</dt><dd>{detalle.fechaSolicitud}</dd></div>
          </dl>
        </div>
        <div className={styles.headerActions}>
          <Button variant="primary">Iniciar preparación</Button>
          <span className={styles.vr} aria-hidden />
          <DropdownMenu
            label="Más acciones de la orden"
            items={[
              { id: 'compartir', label: 'Compartir orden', onSelect: onCompartir },
              { id: 'imprimir', label: 'Imprimir orden', onSelect: onImprimir },
              { id: 'cancelar-pago', label: 'Cancelar pago', onSelect: onCancelarPago },
            ]}
          />
        </div>
      </header>

      <div className={styles.infoCards}>
        <section className={styles.card} aria-labelledby="datos-cliente">
          <h2 id="datos-cliente" className={styles.cardTitle}>Datos del cliente</h2>
          <div className={styles.clienteNombre}>
            <a href="#" className={styles.link} onClick={(e) => e.preventDefault()}>{cliente.nombre}</a>
            {cliente.cuentaMarketplace && (
              <span className={styles.marketplace}>
                <Icon name="verified" size={16} /> Cuenta Marketplace
              </span>
            )}
          </div>
          <div className={styles.datos}>
            <span>Calificación: <StatusTag tone="success">{cliente.calificacion}</StatusTag></span>
            <span>INE: {cliente.ine}</span>
            <span>Correo: {cliente.correo}</span>
            <span>Tel: {cliente.telefono}</span>
            <span className={styles.full}>Oficina: {cliente.oficina}</span>
            <span className={styles.full}>Casa: {cliente.casa}</span>
            <span className={styles.full}>Metodo de pago: {cliente.metodoPago}</span>
          </div>
        </section>

        <section className={styles.card} aria-labelledby="resumen-pago">
          <h2 id="resumen-pago" className={styles.cardTitle}>Resumen del pago</h2>
          <dl className={styles.resumen}>
            {filasPago.map(([l, v, strong]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd className={strong ? styles.strong : ''}>{formatMoney(v)}</dd>
              </div>
            ))}
            <div>
              <dt className={styles.withHelp}>
                Comisión <Icon name="help-16" size={16} label="Comisión del canal de venta" />
              </dt>
              <dd>{formatMoney(pago.comision)}</dd>
            </div>
            <div>
              <dt>Monto a liberar:</dt>
              <dd className={styles.strong}>{formatMoney(pago.montoLiberar)}</dd>
            </div>
          </dl>
        </section>
      </div>

      {detalle.entregas.map((e) => (
        <EntregaCard key={e.id} entrega={e} />
      ))}
    </main>
  );
}
