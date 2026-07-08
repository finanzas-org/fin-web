// App — root, state, routing

import React, { useState, useEffect } from 'react';
import {
  BrowserRouter, Routes, Route, Navigate,
  useNavigate, useParams, useLocation, useOutletContext, Outlet,
} from 'react-router-dom';

import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { ToastStack } from './components/Primitives';

import { Login } from './screens/Login';
import { Dashboard } from './screens/Dashboard';
import { CreditsList } from './screens/CreditsList';
import { NewCredit } from './screens/NewCredit';
import { Schedule } from './screens/Schedule';
import { ClientsList } from './screens/ClientsList';
import { ClientDetail } from './screens/ClientDetail';
import { ClientForm } from './screens/ClientForm';
import { VehiclesList } from './screens/VehiclesList';
import { VehicleDetail } from './screens/VehicleDetail';
import { VehicleForm } from './screens/VehicleForm';
// Reports is migrated (src/screens/Reports.jsx) but intentionally not routed here yet.

import { useClient, useClientCredits, useCreateClient, useUpdateClient } from './hooks/useClients';
import { useVehicle, useCreateVehicle, useUpdateVehicle } from './hooks/useVehicles';
import { useCredit, useCreditSchedule, useCreateCredit, useUpdateCredit } from './hooks/useCredits';
import { useLogin, logout } from './hooks/useAuth';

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
function Layout({ advisor, toasts, dismiss, onLogout, pushToast }) {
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

      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}

// ----- Per-screen route wrappers: translate router state (params/navigate) into
// the same props the screen components already expect.

function DashboardPage() {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => { setCrumbs([{ label: 'Panel' }]); }, [setCrumbs]);
  return (
    <Dashboard
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNew={() => navigate('/credits/new')}
      onGoCredits={() => navigate('/credits')}
    />
  );
}

function CreditsListPage() {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([{ label: 'Panel', onClick: () => navigate('/') }, { label: 'Créditos' }]);
  }, [setCrumbs, navigate]);
  return (
    <CreditsList
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNew={() => navigate('/credits/new')}
    />
  );
}

function NewCreditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { setCrumbs } = useOutletContext();
  const isEdit = !!id;
  const { data: credito, isLoading } = useCredit(id);
  const createMutation = useCreateCredit();
  const updateMutation = useUpdateCredit();

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Créditos', onClick: () => navigate('/credits') },
      { label: isEdit ? `Editar #${id}` : 'Nuevo crédito' },
    ]);
  }, [setCrumbs, navigate, isEdit, id]);

  if (isEdit && isLoading) return <p>Cargando crédito…</p>;
  if (isEdit && !credito) return <Navigate to="/credits" replace />;
  if (isEdit && credito.estado !== 'BORRADOR') return <Navigate to={`/credits/${id}`} replace />;

  const handleSubmit = (form) => {
    if (isEdit) {
      updateMutation.mutate(
        { id: credito.id, data: form },
        { onSuccess: (updated) => navigate(`/credits/${updated.id}`) }
      );
    } else {
      createMutation.mutate(form, {
        onSuccess: (created) => navigate(`/credits/${created.id}`),
      });
    }
  };

  return (
    <NewCredit
      mode={isEdit ? 'edit' : 'create'}
      initial={isEdit ? credito : undefined}
      prefill={!isEdit ? location.state : undefined}
      submitting={createMutation.isPending || updateMutation.isPending}
      submitError={createMutation.error || updateMutation.error}
      onSubmit={handleSubmit}
      onCancel={() => navigate(isEdit ? `/credits/${id}` : '/credits')}
    />
  );
}

function SchedulePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const { credito, cronograma, isLoading, error } = useCreditSchedule(id);

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Créditos', onClick: () => navigate('/credits') },
      { label: credito ? `#${credito.id}` : '' },
    ]);
  }, [setCrumbs, navigate, credito]);

  if (isLoading) return <p>Cargando crédito…</p>;
  if (error || !credito) return <Navigate to="/credits" replace />;

  return (
    <Schedule
      credito={credito}
      cronograma={cronograma || []}
      onBack={() => navigate('/credits')}
      onEdit={() => navigate(`/credits/${id}/edit`)}
    />
  );
}

function ClientsListPage() {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([{ label: 'Panel', onClick: () => navigate('/') }, { label: 'Clientes' }]);
  }, [setCrumbs, navigate]);
  return (
    <ClientsList
      onOpenClient={(cl) => navigate(`/clients/${cl.dni}`)}
      onNewClient={() => navigate('/clients/new')}
    />
  );
}

function ClientDetailPage({ onNewCreditForClient }) {
  const { dni } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const { data: client, isPending, isError } = useClient(dni);
  const { data: clientCredits, isLoading: creditsLoading } = useClientCredits(client?.id);

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Clientes', onClick: () => navigate('/clients') },
      { label: client ? `${client.nombres} ${client.apellidos}` : '' },
    ]);
  }, [setCrumbs, navigate, client]);

  // isPending (not isLoading): useClient(dni) starts disabled while the
  // sibling useClients() list is loading, and a disabled query reports
  // isLoading=false even with no data yet — isPending is the field that
  // stays true through that window, so a cold/direct navigation here
  // doesn't get redirected to /clients before the data ever had a chance
  // to arrive.
  if (isPending) return <p>Cargando cliente…</p>;
  if (isError || !client) return <Navigate to="/clients" replace />;

  return (
    <ClientDetail
      client={client}
      credits={clientCredits}
      creditsLoading={creditsLoading}
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNewCreditForClient={() => onNewCreditForClient(client)}
      onEdit={() => navigate(`/clients/${dni}/edit`)}
    />
  );
}

function ClientFormPage() {
  const { dni } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const isEdit = !!dni;
  const { data: client, isPending } = useClient(dni);
  const createMutation = useCreateClient();
  const updateMutation = useUpdateClient();

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Clientes', onClick: () => navigate('/clients') },
      { label: isEdit ? 'Editar cliente' : 'Nuevo cliente' },
    ]);
  }, [setCrumbs, navigate, isEdit]);

  if (isEdit && isPending) return <p>Cargando cliente…</p>;
  if (isEdit && !client) return <Navigate to="/clients" replace />;

  const handleSubmit = (form) => {
    if (isEdit) {
      updateMutation.mutate(
        { id: client.id, data: form },
        { onSuccess: (updated) => navigate(`/clients/${updated.dni}`) }
      );
    } else {
      createMutation.mutate(form, {
        onSuccess: (created) => navigate(`/clients/${created.dni}`),
      });
    }
  };

  return (
    <ClientForm
      mode={isEdit ? 'edit' : 'create'}
      initial={isEdit ? client : undefined}
      submitting={createMutation.isPending || updateMutation.isPending}
      onSubmit={handleSubmit}
      onCancel={() => navigate(isEdit ? `/clients/${dni}` : '/clients')}
    />
  );
}

function VehiclesListPage() {
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  useEffect(() => {
    setCrumbs([{ label: 'Panel', onClick: () => navigate('/') }, { label: 'Vehículos' }]);
  }, [setCrumbs, navigate]);
  return (
    <VehiclesList
      onOpenVehicle={(v) => navigate(`/vehicles/${v.id}`)}
      onNewVehicle={() => navigate('/vehicles/new')}
    />
  );
}

function VehicleDetailPage({ credits, onNewCreditForVehicle }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  // isPending, not isLoading — see the comment in ClientDetailPage above,
  // same disabled-query-on-cold-navigation issue applies to useVehicle(id).
  const { data: vehicle, isPending, isError } = useVehicle(id);

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Vehículos', onClick: () => navigate('/vehicles') },
      { label: vehicle ? `${vehicle.marca} ${vehicle.modelo}` : '' },
    ]);
  }, [setCrumbs, navigate, vehicle]);

  if (isPending) return <p>Cargando vehículo…</p>;
  if (isError || !vehicle) return <Navigate to="/vehicles" replace />;

  return (
    <VehicleDetail
      vehicle={vehicle}
      credits={credits}
      onOpenCredit={(c) => navigate(`/credits/${c.id}`)}
      onNewCreditForVehicle={() => onNewCreditForVehicle(vehicle)}
      onEdit={() => navigate(`/vehicles/${id}/edit`)}
    />
  );
}

function VehicleFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCrumbs } = useOutletContext();
  const isEdit = !!id;
  const { data: vehicle, isPending } = useVehicle(id);
  const createMutation = useCreateVehicle();
  const updateMutation = useUpdateVehicle();

  useEffect(() => {
    setCrumbs([
      { label: 'Panel', onClick: () => navigate('/') },
      { label: 'Vehículos', onClick: () => navigate('/vehicles') },
      { label: isEdit ? 'Editar vehículo' : 'Nuevo vehículo' },
    ]);
  }, [setCrumbs, navigate, isEdit]);

  if (isEdit && isPending) return <p>Cargando vehículo…</p>;
  if (isEdit && !vehicle) return <Navigate to="/vehicles" replace />;

  const handleSubmit = (form) => {
    if (isEdit) {
      updateMutation.mutate(
        { id: vehicle.id, data: form },
        { onSuccess: (updated) => navigate(`/vehicles/${updated.id}`) }
      );
    } else {
      createMutation.mutate(form, {
        onSuccess: (created) => navigate(`/vehicles/${created.id}`),
      });
    }
  };

  return (
    <VehicleForm
      mode={isEdit ? 'edit' : 'create'}
      initial={isEdit ? vehicle : undefined}
      submitting={createMutation.isPending || updateMutation.isPending}
      onSubmit={handleSubmit}
      onCancel={() => navigate(isEdit ? `/vehicles/${id}` : '/vehicles')}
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
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('access_token'));
  // Credits module is fully connected now (see hooks/useCredits.ts) except
  // for this one leftover: VehicleDetail.jsx's "créditos asociados" table
  // still cross-references this static mock array (no ?vehiculo= filter on
  // the backend yet). Kept only for that placeholder.
  const credits = SEED_CREDITS;
  const [toasts, setToasts] = useState([]);
  const loginMutation = useLogin();

  const pushToast = (t) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((arr) => [...arr, { ...t, id }]);
    setTimeout(() => setToasts((arr) => arr.filter((x) => x.id !== id)), 4000);
  };
  const dismiss = (id) => setToasts((arr) => arr.filter((x) => x.id !== id));

  const handleLogin = ({ user, pwd }) => {
    loginMutation.mutate(
      { username: user, password: pwd },
      {
        onSuccess: () => {
          setIsAuthenticated(true);
          pushToast({ kind: 'success', title: 'Sesión iniciada', desc: ADVISOR.name });
          navigate('/');
        },
        onError: () => {
          pushToast({ kind: 'error', title: 'Usuario o contraseña incorrectos' });
        },
      }
    );
  };
  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
    navigate('/login');
  };

  const handleNewCreditForClient = (client) => {
    pushToast({ kind: 'info', title: 'Pre-cargando formulario', desc: `Cliente ${client.nombres} ${client.apellidos}` });
    navigate('/credits/new', { state: { clienteId: client.id } });
  };
  const handleNewCreditForVehicle = (vehicle) => {
    pushToast({ kind: 'info', title: 'Pre-cargando formulario', desc: `${vehicle.marca} ${vehicle.modelo}` });
    navigate('/credits/new', { state: { vehiculoId: vehicle.id } });
  };

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login onSubmit={handleLogin} />} />

        <Route
          element={
            <RequireAuth isAuthenticated={isAuthenticated}>
              <Layout
                advisor={ADVISOR}
                toasts={toasts}
                dismiss={dismiss}
                onLogout={handleLogout}
                pushToast={pushToast}
              />
            </RequireAuth>
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/credits" element={<CreditsListPage />} />
          <Route path="/credits/new" element={<NewCreditPage />} />
          <Route path="/credits/:id/edit" element={<NewCreditPage />} />
          <Route path="/credits/:id" element={<SchedulePage />} />
          <Route path="/clients" element={<ClientsListPage />} />
          <Route path="/clients/new" element={<ClientFormPage />} />
          <Route path="/clients/:dni/edit" element={<ClientFormPage />} />
          <Route path="/clients/:dni" element={<ClientDetailPage onNewCreditForClient={handleNewCreditForClient} />} />
          <Route path="/vehicles" element={<VehiclesListPage />} />
          <Route path="/vehicles/new" element={<VehicleFormPage />} />
          <Route path="/vehicles/:id/edit" element={<VehicleFormPage />} />
          <Route path="/vehicles/:id" element={<VehicleDetailPage credits={credits} onNewCreditForVehicle={handleNewCreditForVehicle} />} />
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
