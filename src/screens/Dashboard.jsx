// Dashboard (Panel)

import { Button, Badge } from '../components/Primitives';
import { IconPlus, IconChevron } from '../components/Icons';
import { useCredits } from '../hooks/useCredits';

export const Dashboard = ({ onOpenCredit, onNew, onGoCredits }) => {
  const { data: credits = [], isLoading } = useCredits();
  const recent = credits.slice(0, 6);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Panel</h1>
          <div className="sub">Resumen de la cartera de créditos a cargo del asesor.</div>
        </div>
        <div className="page-actions">
          <Button variant="secondary" onClick={onGoCredits}>Ver todos los créditos</Button>
          <Button onClick={onNew} icon={<IconPlus size={16} />}>Nuevo crédito</Button>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="card-head">
          <h2>Créditos recientes</h2>
          <Button variant="ghost" size="sm" onClick={onGoCredits}>
            Ver todos <IconChevron size={14} />
          </Button>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Código</th>
              <th>Cliente</th>
              <th>Vehículo</th>
              <th className="num">Plazo</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={6} className="text-secondary">Cargando créditos…</td></tr>
            ) : recent.map((c) => (
              <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                <td className="mono">#{c.id}</td>
                <td>{c.vehiculo?.cliente?.nombres} {c.vehiculo?.cliente?.apellidos}</td>
                <td>{c.vehiculo?.marca} {c.vehiculo?.modelo}</td>
                <td className="num">{c.plazo_meses} m</td>
                <td><Badge status={c.estado} /></td>
                <td className="text-secondary">{c.fecha_desembolso}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
