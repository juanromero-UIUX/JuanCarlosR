import { useEffect, useState } from 'react';
import { Header, TabMenuHeader } from './components/ds';
import { OrdenesYOperaciones } from './features/ordenes/OrdenesYOperaciones';
import { DetalleOrden } from './features/ordenes/detalle/DetalleOrden';
import { getDetalle } from './features/ordenes/detalle/mockDetalle';
import { ordenes } from './features/ordenes/mockData';

const ordenFromHash = () => {
  const m = window.location.hash.match(/^#orden-(.+)$/);
  return m ? ordenes.find((o) => o.id === decodeURIComponent(m[1])) : undefined;
};

export default function App() {
  const [orden, setOrden] = useState(ordenFromHash);

  useEffect(() => {
    const onHash = () => {
      setOrden(ordenFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  /** Cambia de vista con estado y deja la URL compartible (#orden-ID). */
  const go = (o?: typeof orden) => {
    setOrden(o);
    window.scrollTo(0, 0);
    try {
      history.pushState(null, '', o ? `#orden-${o.id}` : window.location.pathname);
    } catch {
      /* entornos sin history */
    }
  };

  return (
    <>
      <Header role="Operativo" userInitials="RP" cartCount={0} />
      {orden ? (
        <DetalleOrden
          key={orden.id}
          detalle={getDetalle(orden)}
          onBack={() => go(undefined)}
          onImprimir={() => window.print()}
        />
      ) : (
        <OrdenesYOperaciones onSelectOrden={go} />
      )}
      <TabMenuHeader tabs={[{ id: 'principal', label: 'Ventana principal' }]} activeId="principal" />
    </>
  );
}
