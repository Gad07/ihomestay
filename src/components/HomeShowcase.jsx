'use client';

import { useEffect, useState } from 'react';
import { CONTACT } from '@/data/content';
import ProposalOne from './ProposalOne';
import ProposalThree from './ProposalThree';
import ProposalTwo from './ProposalTwo';

export default function HomeShowcase() {
  const [proposal, setProposal] = useState('1');
  const [lang, setLang] = useState('es');
  const [flowType, setFlowType] = useState(null);

  useEffect(() => {
    const match = window.location.hash.match(/propuesta-([123])/);
    if (match) setProposal(match[1]);
  }, []);

  const changeProposal = (num) => {
    const p = String(num);
    setProposal(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.history.replaceState(null, '', `#propuesta-${p}`);
    } catch (_) {}
  };

  const shared = {
    lang,
    onLangChange: setLang,
    onOpenFlow: (type) => setFlowType(type),
  };

  return (
    <>
      {proposal === '1' && <ProposalOne {...shared} />}
      {proposal === '2' && <ProposalTwo {...shared} />}
      {proposal === '3' && <ProposalThree {...shared} />}

      {/* Quiet Proposal Switcher */}
      <div className="switcher" role="navigation" aria-label="Propuestas">
        <button className={`switcher-btn ${proposal === '1' ? 'active' : ''}`} onClick={() => changeProposal(1)}>
          1 · Orbital
        </button>
        <button className={`switcher-btn ${proposal === '2' ? 'active' : ''}`} onClick={() => changeProposal(2)}>
          2 · Arquitectónica
        </button>
        <button className={`switcher-btn ${proposal === '3' ? 'active' : ''}`} onClick={() => changeProposal(3)}>
          3 · Casa 3D
        </button>
      </div>

      {/* Grounded Real-Flow Modals: Apply (Student), Login (Partner), Become a Host, Make a Payment, Contact */}
      {flowType && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setFlowType(null)}>
          <div className="modal-box">
            <button className="modal-close" onClick={() => setFlowType(null)} aria-label="Cerrar">×</button>

            {flowType === 'student' && (
              <>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>Apply · Student Register</h3>
                <p style={{ fontSize: 14, color: '#4B5563' }}>
                  Paso 1 de 3 · Elige programa y destino. Conectado a {CONTACT.hubUrl} (+2,700 estudiantes ubicados).
                </p>
                <div className="modal-grid">
                  <div><label>Nombre completo</label><input type="text" placeholder="Nombre y apellido" /></div>
                  <div><label>Correo electrónico</label><input type="email" placeholder="student@email.com" /></div>
                  <div>
                    <label>Programa</label>
                    <select>
                      <option>Homestay (Familia anfitriona)</option>
                      <option>Co-Living</option>
                      <option>Leasing Program</option>
                      <option>Transport Service (Airport Pickup)</option>
                    </select>
                  </div>
                  <div>
                    <label>Destino en Canadá</label>
                    <select>
                      <option>Toronto</option>
                      <option>Montréal</option>
                      <option>Vancouver</option>
                      <option>Calgary (2027)</option>
                      <option>Ottawa (2027)</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" onClick={() => setFlowType('payment')}>Continuar a pago en CAD</button>
                  <button className="btn btn-outline-dark" onClick={() => setFlowType(null)}>Guardar avance</button>
                </div>
              </>
            )}

            {flowType === 'partner' && (
              <>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>Agencies &amp; Schools · Partner Login</h3>
                <p style={{ fontSize: 14, color: '#4B5563' }}>
                  Acceso para socios estratégicos en {CONTACT.hubUrl}: tarifas netas en CAD, grupos y facturación.
                </p>
                <div className="modal-grid">
                  <div><label>Correo corporativo</label><input type="email" placeholder="partner@agency.com" /></div>
                  <div><label>Contraseña</label><input type="password" placeholder="••••••••" /></div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" onClick={() => setFlowType(null)}>Login</button>
                  <button className="btn btn-outline-dark" onClick={() => setFlowType(null)}>Register Strategic Partner</button>
                </div>
              </>
            )}

            {flowType === 'host' && (
              <>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>Become a Host · Host Families</h3>
                <p style={{ fontSize: 14, color: '#4B5563' }}>
                  Recibe estudiantes internacionales en Toronto, Montréal o Vancouver con visita previa y pago mensual en CAD.
                </p>
                <div className="modal-grid">
                  <div><label>Nombre de la familia</label><input type="text" placeholder="Nombre y apellido" /></div>
                  <div><label>Ciudad y Código Postal</label><input type="text" placeholder="Toronto · M5N 1A4" /></div>
                  <div><label>Habitaciones disponibles</label><select><option>1 habitación</option><option>2 habitaciones</option><option>3+ habitaciones</option></select></div>
                  <div><label>Teléfono / WhatsApp</label><input type="text" placeholder="+1 (416) 579-9541" className="tabular" /></div>
                </div>
                <button className="btn btn-primary" onClick={() => setFlowType(null)}>Enviar solicitud de anfitrión</button>
              </>
            )}

            {flowType === 'payment' && (
              <>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>Make a Payment · CAD</h3>
                <p style={{ fontSize: 14, color: '#4B5563' }}>
                  Liquida tu reserva o factura en dólares canadienses. Recibo automático sincronizado con {CONTACT.hubUrl}.
                </p>
                <div className="modal-grid">
                  <div><label>Número de reserva o factura</label><input type="text" placeholder="Ej. IH-2027-104" className="tabular" /></div>
                  <div><label>Monto (CAD)</label><input type="text" placeholder="$1,280.00 CAD" className="tabular" /></div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label>Forma de pago</label>
                    <select>
                      <option>1. Tarjeta Visa / Mastercard / Amex (Stripe · Moneris)</option>
                      <option>2. Interac e-Transfer (Banco canadiense)</option>
                      <option>3. Transferencia internacional (Factura PDF)</option>
                      <option>4. Paga mi agencia (Strategic Partner Billing)</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => setFlowType(null)}>Pay Now in CAD</button>
              </>
            )}

            {flowType === 'contact' && (
              <>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>Request Information · Contact Us</h3>
                <p style={{ fontSize: 14, color: '#4B5563' }}>
                  {CONTACT.address} · {CONTACT.phone} · {CONTACT.email}
                </p>
                <div className="modal-grid">
                  <div><label>Nombre</label><input type="text" placeholder="Tu nombre" /></div>
                  <div><label>Correo</label><input type="email" placeholder="tu@correo.com" /></div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label>¿En qué podemos ayudarte?</label>
                    <select>
                      <option>Homestay / Co-Living / Leasing</option>
                      <option>Transport Service ( individuales o grupos )</option>
                      <option>Convenio para Agencia o Escuela</option>
                      <option>Quiero ser Familia Anfitriona</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => setFlowType(null)}>Enviar consulta</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
