// Login screen

import React from 'react';
import { Field, Button } from '../components/Primitives';

export const Login = ({ onSubmit }) => {
  const [user, setUser] = React.useState('lquispe');
  const [pwd, setPwd] = React.useState('••••••••••');
  return (
    <div className="login-shell">
      <div className="login-panel">
        <div className="brand-block">
          <div className="mark">CI</div>
          <h1>Compra Inteligente</h1>
          <p>Plataforma interna para asesores de crédito vehicular. Genera y gestiona cronogramas de pago bajo el método francés.</p>
        </div>
        <div className="footer">
          UPC · SI642 Ingeniería Financiera · 2026.1<br />
          v1.0.0 · Sólo personal autorizado
        </div>
      </div>

      <form
        className="login-form"
        onSubmit={(e) => { e.preventDefault(); onSubmit({ user, pwd }); }}
      >
        <h2>Inicio de sesión</h2>
        <div className="sub">Ingresa con tus credenciales del banco.</div>

        <Field
          label="Usuario"
          required
          help="Tu usuario corporativo, sin el dominio. Ejemplo: lquispe."
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <Field
          label="Contraseña"
          required
          help="Contraseña asignada por TI. Vigencia: 90 días."
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />

        <Button type="submit" size="lg">Ingresar</Button>
      </form>
    </div>
  );
};
