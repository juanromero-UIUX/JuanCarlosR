import { useEffect, useState } from 'react';
import { Header, TabMenuHeader } from './components/ds';
import { OrdenesYOperaciones } from './features/ordenes/OrdenesYOperaciones';
import { DetalleOrden } from './features/ordenes/detalle/DetalleOrden';
import { getDetalle } from './features/ordenes/detalle/mockDetalle';
import { ordenes } from './features/ordenes/mockData';

const ordenFromHash = () => {
  const m = window.location.hash.match(/^#orden\/(.+)$/);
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

  return (
    <>
      <Header role="Operativo" userInitials="RP" cartCount={0} />
      {orden ? (
        <DetalleOrden
          key={orden.id}
          detalle={getDetalle(orden)}
          onBack={() => (window.location.hash = '')}
          onImprimir={() => window.print()}
        />
      ) : (
        <OrdenesYOperaciones onSelectOrden={(o) => (window.location.hash = `orden/${o.id}`)} />
      )}
      <TabMenuHeader tabs={[{ id: 'principal', label: 'Ventana principal' }]} activeId="principal" />
    </>
  );
}
