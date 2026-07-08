// Dashboard (Panel)

import { Button, Badge } from '../components/Primitives';
import { IconPlus, IconChevron } from '../components/Icons';

export const Dashboard = ({ credits, onOpenCredit, onNew, onGoCredits }) => {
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
              <th className="num">Monto (S/)</th>
              <th className="num">Cuota (S/)</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((c) => (
              <tr key={c.id} className="clickable" onClick={() => onOpenCredit(c)}>
                <td className="mono">{c.id}</td>
                <td>{c.client}</td>
                <td>{c.vehicle}</td>
                <td className="num">{c.amount}</td>
                <td className="num">{c.installment}</td>
                <td><Badge status={c.status} /></td>
                <td className="text-secondary">{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
