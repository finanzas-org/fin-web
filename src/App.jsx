// App — root, state, routing

import React, { useState, useEffect } from 'react';
import {
  BrowserRouter, Routes, Route, Navigate,
  useNavigate, useParams, useLocation, useOutletContext, Outlet,
} from 'react-router-dom';

import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Modal, Button, ToastStack } from './components/Primitives';

import { Login } from './screens/Login';
import { Dashboard } from './screens/Dashboard';
import { CreditsList } from './screens/CreditsList';
import { NewCredit } from './screens/NewCredit';
import { Schedule } from './screens/Schedule';
import { ClientsList } from './screens/ClientsList';
import { ClientDetail } from './screens/ClientDetail';
import { VehiclesList } from './screens/VehiclesList';
import { VehicleDetail } from './screens/VehicleDetail';
// Reports is migrated (src/screens/Reports.jsx) but intentionally not routed here yet.

import { buildSchedule, fmtMoney, fmtDate } from './data/amortize';
import { SEED_CLIENTS } from './data/clients';
import { SEED_VEHICLES } from './data/vehicles';

import './colors_and_type.css';
import './app.css';

const ADVISOR = {
  name: 'Luis Quispe Romero',
  role: 'Asesor de créditos · BCP',
  initials: 'LQ',
};

const SEED_CREDITS = [
  { id: 'CRD-2026-00184', client: 'Carolina Mendoza Salas', clientDoc: '46821357', vehicle: 'Toyota Yaris XLI 2026', vehicleBrand: 'Toyota', vehicleModel: 'Yaris XLI 1.3 MT', amountRaw: 44800, amount: '44,800.00', tea: 14.50, term: 60, installment: '1,051.42', status: 'VIGENTE', date: '12/03/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00183', client: 'Andrés Vargas Quiroz', clientDoc: '70123981', vehicle: 'Hyundai Tucson GL 2025', vehicleBrand: 'Hyundai', vehicleModel: 'Tucson GL', amountRaw: 78500, amount: '78,500.00', tea: 13.90, term: 48, installment: '2,140.18', status: 'VIGENTE', date: '11/03/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00182', client: 'María Fernanda Ríos', clientDoc: '40293847', vehicle: 'Kia Picanto LX 2026', vehicleBrand: 'Kia', vehicleModel: 'Picanto LX', amountRaw: 32000, amount: '32,000.00', tea: 15.20, term: 36, installment: '1,113.62', status: 'BORRADOR', date: '11/03/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00181', client: 'José Camacho Linares', clientDoc: '08732491', vehicle: 'Suzuki Swift 2025', vehicleBrand: 'Suzuki', vehicleModel: 'Swift', amountRaw: 36500, amount: '36,500.00', tea: 14.00, term: 48, installment: '1,002.55', status: 'VIGENTE', date: '08/03/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00180', client: 'Patricia Ñahui Llanos', clientDoc: '46728103', vehicle: 'Chevrolet Onix 2026', vehicleBrand: 'Chevrolet', vehicleModel: 'Onix LT', amountRaw: 48200, amount: '48,200.00', tea: 14.75, term: 60, installment: '1,141.27', status: 'ANULADO', date: '04/03/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00179', client: 'Diego Tello Sánchez', clientDoc: '47123908', vehicle: 'Nissan Versa Sense 2026', vehicleBrand: 'Nissan', vehicleModel: 'Versa Sense', amountRaw: 52000, amount: '52,000.00', tea: 13.50, term: 60, installment: '1,189.21', status: 'VIGENTE', date: '01/03/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00178', client: 'Lucía Espinoza Mar', clientDoc: '45128376', vehicle: 'Renault Kwid 2026', vehicleBrand: 'Renault', vehicleModel: 'Kwid', amountRaw: 28900, amount: '28,900.00', tea: 15.00, term: 36, installment: '1,002.43', status: 'BORRADOR', date: '28/02/2026', startDate: '2026-04-15' },
  { id: 'CRD-2026-00177', client: 'Roberto Cárdenas Mejía', clientDoc: '09183728', vehicle: 'Mazda 3 Sport 2025', vehicleBrand: 'Mazda', vehicleModel: '3 Sport', amountRaw: 89000, amount: '89,000.00', tea: 13.75, term: 60, installment: '2,053.74', status: 'VIGENTE', date: '24/02/2026', startDate: '2026-04-15' },
];

// ----- Layout: sidebar + topbar shell shared by every authenticated screen
function Layout({ credits, advisor, toasts, dismiss, onLogout, pushToast, modal, onCloseModal, onConfirmAnular }) {
  const location = useLocation();
  const [crumbs, setCrumbs] = useState([{ label: 'Panel' }]);

  const active = location.pathname.startsWith('/credits') ? 'creditos'
    : location.pathname.startsWith('/clients') ? 'clientes'
    : location.pathname.startsWith('/vehicles') ? 'vehiculos'
    : 'panel';

  const navigate = useNavigate();
  const handleNavigate = (id) => {
    const map = { panel: '/', creditos: '/credits', clientes: '/clients', vehiculos: '/vehicles' };
    if (map[id]) navigate(map[id]);
    else pushToast({ kind: 'info', title: 'Sección en construcción', desc: 'Disponible en una siguiente versión.' });
  };

  return (
    <div className="app">
      <Sidebar active={active} onNavigate={handleNavigate} onLogout={onLogout} advisor={advisor} />

      <div className="main-col">
        <TopBar crumbs={crumbs} advisor={advisor} />
        <main className="content">
          <div className="content-inner">
            <Outlet context={{ setCrumbs }} />
          </div>
        </main>
      </div>

      <Modal open={modal?.kind === 'anular'} onClose={onCloseModal}>
        <div className="modal-body">
          <h3>Anular crédito</h3>
          <p>
            ¿Anular el crédito <span className="id">{modal?.credit?.id}</span>? Esta acción no se puede deshacer.
          </p>
        </div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={onCloseModal}>Cancelar</Button>
          <Button variant="destructive" onClick={onConfirmAnular}>Sí, anular</Button>
        </div>
      </Modal>

      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}

// ----- Per-screen route wrappers: translate router state (params/navigate) into
// the same props the screen components already expect.

function DashboardPage({ credits }) {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => { setCrumbs([{ label: 'Panel' }]); }, [setCrumbs]);
  return (
    <Dashboard
      credits={credits}
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNew={() => navigate('/credits/new')}
      onGoCredits={() => navigate('/credits')}
    />
  );
}

function CreditsListPage({ credits }) {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([{ label: 'Panel', onClick: () => navigate('/') }, { label: 'Créditos' }]);
  }, [setCrumbs, navigate]);
  return (
    <CreditsList
      credits={credits}
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNew={() => navigate('/credits/new')}
    />
  );
}

function NewCreditPage({ onSaveDraft, onGenerate }) {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Créditos', onClick: () => navigate('/credits') },
      { label: 'Nuevo crédito' },
    ]);
  }, [setCrumbs, navigate]);
  return (
    <NewCredit
      onSaveDraft={onSaveDraft}
      onGenerate={onGenerate}
      onCancel={() => navigate('/credits')}
    />
  );
}

function SchedulePage({ credits, onAnular }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const credit = credits.find((c) => c.id === id);

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Créditos', onClick: () => navigate('/credits') },
      { label: credit?.id || '' },
    ]);
  }, [setCrumbs, navigate, credit]);

  if (!credit) return <Navigate to="/credits" replace />;
  return <Schedule credit={credit} onAnular={() => onAnular(credit)} onBack={() => navigate('/credits')} />;
}

function ClientsListPage({ credits }) {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([{ label: 'Panel', onClick: () => navigate('/') }, { label: 'Clientes' }]);
  }, [setCrumbs, navigate]);
  return (
    <ClientsList
      clients={SEED_CLIENTS}
      credits={credits}
      onOpenClient={(cl) => navigate(`/clients/${cl.doc}`)}
    />
  );
}

function ClientDetailPage({ credits, onNewCreditForClient }) {
  const { doc } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const client = SEED_CLIENTS.find((c) => c.doc === doc);

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Clientes', onClick: () => navigate('/clients') },
      { label: client?.name || '' },
    ]);
  }, [setCrumbs, navigate, client]);

  if (!client) return <Navigate to="/clients" replace />;
  return (
    <ClientDetail
      client={client}
      credits={credits}
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNewCreditForClient={() => onNewCreditForClient(client)}
      onBack={() => navigate('/clients')}
    />
  );
}

function VehiclesListPage({ credits }) {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([{ label: 'Panel', onClick: () => navigate('/') }, { label: 'Vehículos' }]);
  }, [setCrumbs, navigate]);
  return (
    <VehiclesList
      vehicles={SEED_VEHICLES}
      credits={credits}
      onOpenVehicle={(v) => navigate(`/vehicles/${v.sku}`)}
    />
  );
}

function VehicleDetailPage({ credits, onNewCreditForVehicle }) {
  const { sku } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const vehicle = SEED_VEHICLES.find((v) => v.sku === sku);

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Vehículos', onClick: () => navigate('/vehicles') },
      { label: vehicle ? `${vehicle.brand} ${vehicle.model}` : '' },
    ]);
  }, [setCrumbs, navigate, vehicle]);

  if (!vehicle) return <Navigate to="/vehicles" replace />;
  return (
    <VehicleDetail
      vehicle={vehicle}
      credits={credits}
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNewCreditForVehicle={() => onNewCreditForVehicle(vehicle)}
      onBack={() => navigate('/vehicles')}
    />
  );
}

function RequireAuth({ isAuthenticated, children }) {
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

// ----- Root: owns state, wraps everything in the router
function AppRoutes() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credits, setCredits] = useState(SEED_CREDITS);
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  const pushToast = (t) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((arr) => [...arr, { ...t, id }]);
    setTimeout(() => setToasts((arr) => arr.filter((x) => x.id !== id)), 4000);
  };
  const dismiss = (id) => setToasts((arr) => arr.filter((x) => x.id !== id));

  const handleLogin = () => {
    setIsAuthenticated(true);
    pushToast({ kind: 'success', title: 'Sesión iniciada', desc: ADVISOR.name });
    navigate('/');
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('/login');
  };

  const handleSaveDraft = (form) => {
    const id = `CRD-2026-00${185 + credits.filter((c) => c.status === 'BORRADOR').length}`;
    const newCredit = {
      id,
      client: form.clientName || 'Sin nombre',
      clientDoc: form.clientDoc,
      vehicle: `${form.vehicleBrand} ${form.vehicleModel}`.trim() || '—',
      vehicleBrand: form.vehicleBrand, vehicleModel: form.vehicleModel,
      amountRaw: Number(String(form.amount).replace(/[^\d.]/g, '')) || 0,
      amount: form.amount, tea: Number(form.tea) || 0, term: Number(form.term) || 0,
      installment: '—',
      status: 'BORRADOR',
      date: fmtDate(new Date()),
      startDate: form.startDate,
    };
    setCredits([newCredit, ...credits]);
    pushToast({ kind: 'success', title: 'Borrador guardado', desc: `${id} · hace un momento` });
    navigate('/credits');
  };

  const handleGenerate = (form) => {
    const id = `CRD-2026-00${185 + credits.length}`;
    const principal = Number(String(form.amount).replace(/[^\d.]/g, '')) || 0;
    const { cuota } = buildSchedule({
      principal, teaPct: Number(form.tea), termMonths: Number(form.term), startDate: form.startDate,
    });
    const newCredit = {
      id,
      client: form.clientName,
      clientDoc: form.clientDoc,
      vehicle: `${form.vehicleBrand} ${form.vehicleModel}`.trim(),
      vehicleBrand: form.vehicleBrand, vehicleModel: form.vehicleModel,
      amountRaw: principal,
      amount: fmtMoney(principal),
      tea: Number(form.tea),
      term: Number(form.term),
      installment: fmtMoney(cuota),
      status: 'VIGENTE',
      date: fmtDate(new Date()),
      startDate: form.startDate,
    };
    setCredits([newCredit, ...credits]);
    pushToast({ kind: 'success', title: 'Cronograma generado', desc: `${id} · ${form.term} cuotas mensuales` });
    navigate(`/credits/${id}`);
  };

  const handleAnular = (credit) => setModal({ kind: 'anular', credit });
  const confirmAnular = () => {
    if (!modal) return;
    const updated = credits.map((c) =>
      c.id === modal.credit.id ? { ...c, status: 'ANULADO' } : c
    );
    setCredits(updated);
    pushToast({ kind: 'info', title: 'Crédito anulado', desc: `${modal.credit.id} ya no se puede modificar.` });
    setModal(null);
  };

  const handleNewCreditForClient = (client) => {
    pushToast({ kind: 'info', title: 'Pre-cargando formulario', desc: `Cliente ${client.name}` });
    navigate('/credits/new');
  };
  const handleNewCreditForVehicle = (vehicle) => {
    pushToast({ kind: 'info', title: 'Pre-cargando formulario', desc: `${vehicle.brand} ${vehicle.model}` });
    navigate('/credits/new');
  };

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login onSubmit={handleLogin} />} />

        <Route
          element={
            <RequireAuth isAuthenticated={isAuthenticated}>
              <Layout
                credits={credits}
                advisor={ADVISOR}
                toasts={toasts}
                dismiss={dismiss}
                onLogout={handleLogout}
                pushToast={pushToast}
                modal={modal}
                onCloseModal={() => setModal(null)}
                onConfirmAnular={confirmAnular}
              />
            </RequireAuth>
          }
        >
          <Route path="/" element={<DashboardPage credits={credits} />} />
          <Route path="/credits" element={<CreditsListPage credits={credits} />} />
          <Route path="/credits/new" element={<NewCreditPage onSaveDraft={handleSaveDraft} onGenerate={handleGenerate} />} />
          <Route path="/credits/:id" element={<SchedulePage credits={credits} onAnular={handleAnular} />} />
          <Route path="/clients" element={<ClientsListPage credits={credits} />} />
          <Route path="/clients/:doc" element={<ClientDetailPage credits={credits} onNewCreditForClient={handleNewCreditForClient} />} />
          <Route path="/vehicles" element={<VehiclesListPage credits={credits} />} />
          <Route path="/vehicles/:sku" element={<VehicleDetailPage credits={credits} onNewCreditForVehicle={handleNewCreditForVehicle} />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!isAuthenticated && <ToastStack toasts={toasts} onDismiss={dismiss} />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
