import { useState } from 'react';
import { Alert, Button, Checkbox, Icon, RadioGroup, SelectField, StatusTag, TextAreaField } from '../../../components/ds';
import { formatMoney } from './format';
import type { Articulo, Entrega } from './types';
import styles from './EntregaCard.module.css';

const aprobadores = [
  { value: 'mpg', label: 'Maria Paula Gomez' },
  { value: 'jrl', label: 'Jorge Ruiz López' },
];
const motivos = [
  { value: 'cliente', label: 'Solicitud del cliente' },
  { value: 'no-disponible', label: 'Artículo no disponible' },
  { value: 'vencida', label: 'Pasó la fecha límite' },
  { value: 'error', label: 'Error en la orden' },
];

type Modo = 'acciones' | 'cancelacion' | 'enviada';

export function EntregaCard({ entrega }: { entrega: Entrega }) {
  const [modo, setModo] = useState<Modo>('acciones');
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set());
  const [aprobador, setAprobador] = useState('mpg');
  const [metodo, setMetodo] = useState('presencial');
  const [motivo, setMotivo] = useState('');
  const [detalle, setDetalle] = useState('');
  const [cancelados, setCancelados] = useState<Articulo[]>([]);

  const enCancelacion = modo === 'cancelacion';
  const articulos = entrega.articulos.filter((a) => !cancelados.some((c) => c.id === a.id));
  const elegidos = articulos.filter((a) => seleccion.has(a.id));
  const totalDevolver = elegidos.reduce((s, a) => s + a.precio, 0);
  const todos = elegidos.length === articulos.length && articulos.length > 0;
  const esRecoleccion = entrega.tipo === 'recoleccion';

  const toggle = (id: string) =>
    setSeleccion((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const salir = () => {
    setModo('acciones');
    setSeleccion(new Set());
    setMotivo('');
    setDetalle('');
  };

  const solicitar = () => {
    setCancelados((prev) => [...prev, ...elegidos]);
    setModo('enviada');
    setSeleccion(new Set());
    setMotivo('');
    setDetalle('');
  };

  return (
    <section className={styles.card} aria-label={esRecoleccion ? 'Recolección en sucursal' : 'Envío a domicilio'}>
      <div className={styles.head}>
        <div className={styles.lugar}>
          <p className={styles.direccion}>
            <span>{esRecoleccion ? 'Recoger en:' : 'Dirección:'}</span> <span className={styles.ellipsis}>{entrega.lugar}</span>
          </p>
          <p className={styles.modalidad}>
            {esRecoleccion ? 'Recolección:' : 'Envio:'} {entrega.modalidad}
            <Icon name="help-16" size={16} label={esRecoleccion ? 'El cliente recoge en sucursal' : 'Tiempo de entrega estándar'} />
          </p>
        </div>
        {entrega.vencida ? (
          <Alert state="negative" title={`${esRecoleccion ? 'Recolección vencida' : 'Envío vencido'}: ${entrega.fechaLimite}`}>
            Venció hace {entrega.vencida.hace}. {esRecoleccion ? 'El cliente no ha recogido el artículo.' : 'El artículo no se ha enviado.'}
          </Alert>
        ) : (
          <Alert state="info" title={`Fecha limite: ${entrega.fechaLimite}`} />
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.items}>
          {enCancelacion && (
            <div className={styles.seleccionBar}>
              <Checkbox
                label="Seleccionar todos los artículos"
                checked={todos}
                indeterminate={elegidos.length > 0 && !todos}
                onChange={() => setSeleccion(todos ? new Set() : new Set(articulos.map((a) => a.id)))}
              />
              <span className={styles.seleccionados}>{elegidos.length} Seleccionados</span>
              {elegidos.length > 0 && (
                <Button variant="link" onClick={() => setSeleccion(new Set())}>Deseleccionar todos</Button>
              )}
            </div>
          )}

          <div className={styles.grupo}>
            <div className={styles.grupoHead}>
              <h3 className={styles.grupoTitulo}>{entrega.transaccion}</h3>
              {entrega.vencida && <StatusTag tone="negative">Fecha límite vencida</StatusTag>}
            </div>
            {articulos.map((a) => (
              <article key={a.id} className={styles.item}>
                {enCancelacion && (
                  <Checkbox label={`Cancelar ${a.nombre}`} checked={seleccion.has(a.id)} onChange={() => toggle(a.id)} />
                )}
                <div className={styles.imageWrap}>
                  <img src={a.imagen} alt="" width={96} height={96} />
                  <span className={styles.condicion}><StatusTag>{a.condicion}</StatusTag></span>
                </div>
                <div className={styles.info}>
                  <p className={styles.nombre} title={a.nombre}>{a.nombre}</p>
                  <p>SKU: {a.sku}</p>
                  <p className={styles.precio}>
                    Precio de venta: {formatMoney(a.precio)}
                    {a.precioOriginal && <s>{formatMoney(a.precioOriginal)}</s>}
                    {a.descuento && <span>{a.descuento}</span>}
                    <Icon name="help-16" size={16} label="Precio con descuento aplicado" />
                  </p>
                  <p className={styles.ubicacion}>Ubicación física: <span>{a.ubicacion}</span></p>
                </div>
              </article>
            ))}
            {articulos.length === 0 && <p className={styles.vacio}>Todos los artículos de esta entrega tienen solicitud de cancelación.</p>}
            {cancelados.length > 0 && (
              <ul className={styles.cancelados}>
                {cancelados.map((c) => (
                  <li key={c.id}>
                    <StatusTag tone="warning">Cancelación solicitada</StatusTag> {c.nombre}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className={styles.panel}>
          {enCancelacion ? (
            <form
              className={styles.form}
              onSubmit={(e) => {
                e.preventDefault();
                solicitar();
              }}
            >
              <h3 className={styles.panelTitle}>Solicitud de cancelación</h3>
              <p className={styles.hint}>Selecciona los artículos que quieres cancelar.</p>
              <SelectField label="Aprobador" value={aprobador} options={aprobadores} onChange={setAprobador} />
              <RadioGroup
                label="Método de aprobación"
                name={`metodo-${entrega.id}`}
                value={metodo}
                onChange={setMetodo}
                options={[
                  { value: 'presencial', label: 'Presencial', help: 'El aprobador autoriza desde esta caja' },
                  { value: 'solicitud', label: 'Enviar solicitud', help: 'El aprobador recibe la solicitud para autorizarla' },
                ]}
              />
              <SelectField label="Motivo" value={motivo} options={motivos} onChange={setMotivo} />
              <TextAreaField label="Detalle" optional value={detalle} onChange={setDetalle} />
              <div className={styles.total}>
                <span>Total a devolver:</span>
                <span className={styles.totalMonto}>{formatMoney(totalDevolver)}MXN</span>
              </div>
              <div className={styles.botones}>
                <Button block onClick={salir}>Cancelar</Button>
                <Button block variant="primary" type="submit" disabled={elegidos.length === 0 || !motivo}>
                  Solicitar
                </Button>
              </div>
            </form>
          ) : (
            <div className={styles.botones}>
              {modo === 'enviada' && (
                <Alert state="info" filled title="Solicitud enviada">
                  El aprobador revisará la cancelación.
                </Alert>
              )}
              {articulos.length > 0 && (
                <>
                  {entrega.vencida ? (
                    <>
                      <Button block variant="primary">Dar prórroga</Button>
                      {!esRecoleccion && <Button block>Iniciar preparación</Button>}
                    </>
                  ) : (
                    <>
                      <Button block variant="primary">{esRecoleccion ? 'Preparar para recolección' : 'Iniciar preparación'}</Button>
                      <Button block>Dar prórroga</Button>
                    </>
                  )}
                  <Button block onClick={() => setModo('cancelacion')}>Cancelar</Button>
                </>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
