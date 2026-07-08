// VehicleForm — create and edit vehiculo in the same component (mode is
// determined by the caller via the `mode` prop, based on whether the route
// carried an :id param).

import React from 'react';
import { Field, Button } from '../components/Primitives';
import { useClients } from '../hooks/useClients';

export const VehicleForm = ({ mode = 'create', initial, onSubmit, onCancel, submitting }) => {
  const { data: clients = [], isLoading: clientsLoading } = useClients();

  const [form, setForm] = React.useState(() => ({
    cliente_id: initial?.cliente?.id ? String(initial.cliente.id) : '',
    marca: initial?.marca || '',
    modelo: initial?.modelo || '',
    anio: initial?.anio ? String(initial.anio) : '',
    precio_venta: initial?.precio_venta || '',
    moneda: initial?.moneda || 'PEN',
  }));
  const [errors, setErrors] = React.useState({});

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.cliente_id) e.cliente_id = 'Selecciona el cliente dueño del vehículo.';
    if (!form.marca) e.marca = 'Ingresa la marca del vehículo.';
    if (!form.modelo) e.modelo = 'Ingresa el modelo del vehículo.';
    if (!form.anio || Number(form.anio) < 1900) e.anio = 'Ingresa un año válido.';
    if (!form.precio_venta || Number(form.precio_venta) <= 0) e.precio_venta = 'El precio debe ser mayor a 0.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      cliente_id: Number(form.cliente_id),
      marca: form.marca,
      modelo: form.modelo,
      anio: Number(form.anio),
      precio_venta: form.precio_venta,
      moneda: form.moneda,
    });
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{mode === 'edit' ? 'Editar vehículo' : 'Nuevo vehículo'}</h1>
          <div className="sub">
            Datos del vehículo y su propietario. Todos los campos con <span style={{ color: '#DC2626' }}>*</span> son obligatorios.
          </div>
        </div>
        <div className="page-actions">
          <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
          <Button onClick={handleSubmit} disabled={submitting}>
            {mode === 'edit' ? 'Guardar cambios' : 'Crear vehículo'}
          </Button>
        </div>
      </div>

      <div className="card">
        <form className="form-section" onSubmit={handleSubmit}>
          <h2>Datos del vehículo</h2>
          <div className="form-grid">
            <Field
              label="Cliente"
              required
              help="Cliente propietario del vehículo. El backend no permite un vehículo sin cliente asociado."
              error={errors.cliente_id}
              fullWidth
            >
              <select value={form.cliente_id} onChange={set('cliente_id')} disabled={clientsLoading}>
                <option value="">
                  {clientsLoading ? 'Cargando clientes…' : 'Selecciona un cliente…'}
                </option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombres} {c.apellidos} — {c.dni}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              label="Marca"
              required
              help="Marca del vehículo."
              value={form.marca}
              onChange={set('marca')}
              error={errors.marca}
              placeholder="Toyota"
            />
            <Field
              label="Modelo"
              required
              help="Modelo y versión del vehículo."
              value={form.modelo}
              onChange={set('modelo')}
              error={errors.modelo}
              placeholder="Yaris XLI 1.3 MT"
            />
            <Field
              label="Año"
              required
              help="Año de fabricación del vehículo."
              type="number"
              value={form.anio}
              onChange={set('anio')}
              error={errors.anio}
              placeholder="2026"
            />
            <Field
              label="Precio de venta"
              required
              help="Precio comercial del vehículo, en la moneda seleccionada."
              type="number"
              step="0.01"
              value={form.precio_venta}
              onChange={set('precio_venta')}
              error={errors.precio_venta}
              placeholder="56900.00"
            />
            <Field
              label="Moneda"
              required
              help="Moneda en la que se registra el precio de venta."
            >
              <select value={form.moneda} onChange={set('moneda')}>
                <option value="PEN">Soles (PEN)</option>
                <option value="USD">Dólares (USD)</option>
              </select>
            </Field>
          </div>
        </form>
      </div>
    </>
  );
};
