// ClientForm — create and edit cliente in the same component (mode is
// determined by the caller via the `mode` prop, based on whether the route
// carried a :dni param).

import React from 'react';
import { Field, Button } from '../components/Primitives';

export const ClientForm = ({ mode = 'create', initial, onSubmit, onCancel, submitting }) => {
  const [form, setForm] = React.useState(() => ({
    nombres: initial?.nombres || '',
    apellidos: initial?.apellidos || '',
    dni: initial?.dni || '',
    telefono: initial?.telefono || '',
    correo: initial?.correo || '',
    direccion: initial?.direccion || '',
  }));
  const [errors, setErrors] = React.useState({});

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.nombres) e.nombres = 'Ingresa los nombres del cliente.';
    if (!form.apellidos) e.apellidos = 'Ingresa los apellidos del cliente.';
    if (!/^\d{8}$/.test(form.dni)) e.dni = 'El DNI debe tener 8 dígitos.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{mode === 'edit' ? 'Editar cliente' : 'Nuevo cliente'}</h1>
          <div className="sub">
            Datos de identificación y contacto del cliente. Todos los campos con <span style={{ color: '#DC2626' }}>*</span> son obligatorios.
          </div>
        </div>
        <div className="page-actions">
          <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
          <Button onClick={handleSubmit} disabled={submitting}>
            {mode === 'edit' ? 'Guardar cambios' : 'Crear cliente'}
          </Button>
        </div>
      </div>

      <div className="card">
        <form className="form-section" onSubmit={handleSubmit}>
          <h2>Datos del cliente</h2>
          <div className="form-grid">
            <Field
              label="Nombres"
              required
              help="Nombres del cliente, tal como figuran en el documento de identidad."
              value={form.nombres}
              onChange={set('nombres')}
              error={errors.nombres}
              placeholder="Carolina"
            />
            <Field
              label="Apellidos"
              required
              help="Apellidos del cliente, tal como figuran en el documento de identidad."
              value={form.apellidos}
              onChange={set('apellidos')}
              error={errors.apellidos}
              placeholder="Mendoza Salas"
            />
            <Field
              label="DNI"
              required
              help="Documento de identidad, 8 dígitos. No se puede modificar luego de creado el cliente."
              value={form.dni}
              onChange={set('dni')}
              error={errors.dni}
              placeholder="46821357"
              disabled={mode === 'edit'}
            />
            <Field
              label="Teléfono"
              help="Teléfono móvil de contacto."
              value={form.telefono}
              onChange={set('telefono')}
              placeholder="987 432 110"
            />
            <Field
              label="Correo electrónico"
              help="Correo de contacto del cliente."
              type="email"
              value={form.correo}
              onChange={set('correo')}
              placeholder="cliente@correo.pe"
            />
            <Field
              label="Dirección"
              help="Dirección completa de domicilio del cliente."
              value={form.direccion}
              onChange={set('direccion')}
              placeholder="Av. Larco 345, Miraflores"
              fullWidth
            />
          </div>
        </form>
      </div>
    </>
  );
};
