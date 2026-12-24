/* ==========================================================================
   iHomestay Canada 2027 — Interactive Showcase Logic
   Handles: 3 Proposal Switcher, EN/ES/FR/PT I18N, Audience Selector Tabs,
            Live Cost Estimator, FAQ Accordion, Flow Preview Modals
   ========================================================================== */

const AUDIENCE_DATA = {
  student: {
    eyebrow: { es: 'Estudiantes internacionales', en: 'International students', fr: 'Étudiants internationaux', pt: 'Estudantes internacionais' },
    title: {
      es: 'Tu hogar seguro y acogedor cerca de tu escuela en Canadá',
      en: 'Your safe, welcoming home near your school in Canada',
      fr: 'Votre foyer sûr et chaleureux près de votre école au Canada',
      pt: 'Sua casa segura e acolhedora perto da sua escola no Canadá'
    },
    desc: {
      es: 'Vive con una familia anfitriona previamente verificada, practica el idioma todos los días y disfruta comidas caseras desde tu llegada.',
      en: 'Live with a pre-screened host family, practice your language every day, and enjoy home-cooked meals from day one.',
      fr: 'Vivez dans une famille d’accueil vérifiée, pratiquez la langue chaque jour et profitez de repas faits maison.',
      pt: 'Viva com uma família anfitriã verificada, pratique o idioma todos os dias e aproveite refeições caseiras.'
    },
    bullets: [
      'Habitaciones privadas o compartidas, amobladas y con Wi-Fi de alta velocidad',
      'Planes de 2 o 3 comidas caseras diarias (opciones vegetarianas y alergias)',
      'Traslado opcional desde el aeropuerto directo a la puerta de tu familia',
      'Soporte 24/7 en tu idioma y reglamento claro desde el primer día'
    ],
    cta: 'Student register →',
    ctaAction: 'student',
    badgeLeft: 'Toronto · Desde [$XXX]/semana',
    badgeRight: 'Familias verificadas 100%',
    img: 'assets/images/student-bedroom.jpg'
  },
  agency: {
    eyebrow: { es: 'Agencias de viaje y educación', en: 'Travel & education agencies', fr: 'Agences de voyage et d’éducation', pt: 'Agências de viagem e educação' },
    title: {
      es: 'Un proveedor confiable con tarifas netas y portal en tiempo real',
      en: 'A reliable partner with net rates and a real-time portal',
      fr: 'Un partenaire fiable avec tarifs nets et portail en temps réel',
      pt: 'Um parceiro confiável com tarifas líquidas e portal em tempo real'
    },
    desc: {
      es: 'Gestiona tus reservas, facturas y perfiles de familias desde iHomeHub. Respuesta rápida, comisiones competitivas y soporte dedicado.',
      en: 'Manage bookings, invoices, and host profiles from iHomeHub. Fast response, competitive commissions, and dedicated support.',
      fr: 'Gérez vos réservations, factures et profils de familles depuis iHomeHub.',
      pt: 'Gerencie reservas, faturas e perfis de famílias direto no iHomeHub.'
    },
    bullets: [
      'Tarifas netas exclusivas y cuota de registro preferencial para socios',
      'Portal iHomeHub para seguir estatus de estudiantes y descargas de facturas',
      'Opción "Paga mi agencia" ligada directamente a tu factura mensual',
      'Cobertura en Toronto y expansión a Vancouver, Montréal, Calgary y Ottawa'
    ],
    cta: 'Register my agency →',
    ctaAction: 'partner',
    badgeLeft: 'Portal app.ihomehub.ca',
    badgeRight: 'Aprobación ágil',
    img: 'assets/images/dinner-table.jpg'
  },
  school: {
    eyebrow: { es: 'Escuelas y colleges', en: 'Schools & colleges', fr: 'Écoles et collèges', pt: 'Escolas e colleges' },
    title: {
      es: 'Alojamiento supervisado para tus alumnos individuales y grupos',
      en: 'Supervised housing for individual students and groups',
      fr: 'Hébergement supervisé pour vos étudiants et groupes',
      pt: 'Acomodação supervisionada para alunos individuais e grupos'
    },
    desc: {
      es: 'Nos convertimos en la extensión de tu oficina internacional: programas de temporada, campamentos de verano y control de calidad continuo.',
      en: 'We act as an extension of your international office: seasonal programs, summer camps, and continuous quality checks.',
      fr: 'Nous devenons le prolongement de votre bureau international.',
      pt: 'Atuamos como extensão do seu escritório internacional.'
    },
    bullets: [
      'Asignación estratégica considerando tiempos de transporte hacia tu campus',
      'Coordinación logística para grupos y programas de temporada',
      'Verificación de antecedentes y visitas presenciales a cada hogar',
      'Reportes centralizados y comunicación directa vía Partner Login'
    ],
    cta: 'Solicitar propuesta →',
    ctaAction: 'partner',
    badgeLeft: 'Grupos & Temporadas',
    badgeRight: 'Supervisión académica',
    img: 'assets/images/toronto-city.jpg'
  },
  host: {
    eyebrow: { es: 'Familias anfitrionas', en: 'Host families', fr: 'Familles d’accueil', pt: 'Famílias anfitriãs' },
    title: {
      es: 'Genera un ingreso mensual compartiendo la cultura canadiense',
      en: 'Earn monthly income sharing Canadian culture',
      fr: 'Générez un revenu mensuel en partageant la culture canadienne',
      pt: 'Gere renda mensal compartilhando a cultura canadense'
    },
    desc: {
      es: 'Recibe estudiantes internacionales en tu hogar con acompañamiento constante de nuestro equipo local y pagos puntuales en CAD.',
      en: 'Welcome international students into your home with ongoing local team support and reliable payments in CAD.',
      fr: 'Accueillez des étudiants internationaux avec un accompagnement continu.',
      pt: 'Receba estudantes internacionais com apoio contínuo da nossa equipe local.'
    },
    bullets: [
      'Pago mensual puntual y transparente en dólares canadienses (CAD)',
      'Acompañamiento cercano y resolución de dudas 24/7',
      'Tú eliges las edades y el perfil de estudiante que deseas recibir',
      'Proceso claro en 4 pasos: solicitud, visita, aprobación y bienvenida'
    ],
    cta: 'Become a host →',
    ctaAction: 'host',
    badgeLeft: 'Comunidad iHomestay',
    badgeRight: 'Pago puntual en CAD',
    img: 'assets/images/dinner-table.jpg'
  },
  parent: {
    eyebrow: { es: 'Padres de estudiantes menores', en: 'Parents of minor students', fr: 'Parents d’étudiants mineurs', pt: 'Pais de estudantes menores' },
    title: {
      es: 'Tranquilidad total: seleccionamos y supervisamos cada familia',
      en: 'Total peace of mind: we vet and supervise every family',
      fr: 'Tranquillité totale : chaque famille est sélectionnée et suivie',
      pt: 'Tranquilidade total: selecionamos e supervisionamos cada família'
    },
    desc: {
      es: 'Sabemos lo importante que es enviar a tu hijo a otro país. Por eso visitamos personalmente cada casa y mantenemos línea abierta 24/7.',
      en: 'We know how important it is to send your child abroad. That is why we personally inspect every home and stay available 24/7.',
      fr: 'Nous visitons personnellement chaque foyer et restons disponibles 24/7.',
      pt: 'Visitamos pessoalmente cada casa e mantemos suporte aberto 24/7.'
    },
    bullets: [
      'Verificación de antecedentes penales y referencias de toda la familia',
      'Inspección presencial de seguridad, limpieza y entorno del barrio',
      'Contacto directo por WhatsApp y teléfono en Toronto (+1 416-579-9541)',
      'Seguimiento continuo durante toda la estancia del estudiante'
    ],
    cta: 'Hablar con un asesor →',
    ctaAction: 'student',
    badgeLeft: 'Soporte 24/7',
    badgeRight: 'Seguridad verificada',
    img: 'assets/images/dinner-table.jpg'
  }
};

const I18N_UI = {
  es: {
    tagline: 'Your Canadian home away from home',
    partnerLogin: 'Partner login',
    becomeHost: 'Become a host',
    studentRegister: 'Student register',
    navStudents: 'Estudiantes',
    navAgencies: 'Agencias y escuelas',
    navCities: 'Ciudades',
    navServices: 'Servicios',
    navFaq: 'FAQ',
    selectorPrompt: '¿Cómo podemos ayudarte hoy? Elige tu perfil:'
  },
  en: {
    tagline: 'Your Canadian home away from home',
    partnerLogin: 'Partner login',
    becomeHost: 'Become a host',
    studentRegister: 'Student register',
    navStudents: 'Students',
    navAgencies: 'Agencies & Schools',
    navCities: 'Cities',
    navServices: 'Services',
    navFaq: 'FAQ',
    selectorPrompt: 'How can we help you today? Choose your profile:'
  },
  fr: {
    tagline: 'Votre chez-vous au Canada',
    partnerLogin: 'Espace partenaire',
    becomeHost: 'Devenir hôte',
    studentRegister: 'Inscription étudiant',
    navStudents: 'Étudiants',
    navAgencies: 'Agences et écoles',
    navCities: 'Villes',
    navServices: 'Services',
    navFaq: 'FAQ',
    selectorPrompt: 'Comment pouvons-nous vous aider ? Choisissez votre profil :'
  },
  pt: {
    tagline: 'Seu lar canadense longe de casa',
    partnerLogin: 'Login parceiro',
    becomeHost: 'Seja anfitrião',
    studentRegister: 'Cadastro estudante',
    navStudents: 'Estudantes',
    navAgencies: 'Agências e escolas',
    navCities: 'Cidades',
    navServices: 'Serviços',
    navFaq: 'FAQ',
    selectorPrompt: 'Como podemos ajudar hoje? Escolha seu perfil:'
  }
};

let currentLang = 'es';
let currentAudience = 'student';
let currentProposal = '1';

/* Proposal Switcher */
function setProposal(num) {
  currentProposal = String(num);
  document.querySelectorAll('.proposal-view').forEach(el => {
    el.classList.toggle('active', el.dataset.proposal === currentProposal);
  });
  document.querySelectorAll('.switcher-btn[data-target]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === currentProposal);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  try { history.replaceState(null, '', '#propuesta-' + currentProposal); } catch (e) {}
}

/* Language Switcher */
function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  const dict = I18N_UI[lang] || I18N_UI.es;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  renderAudience(currentAudience);
}

/* Audience Selector Sync across all 3 proposals */
function renderAudience(audKey) {
  currentAudience = audKey;
  const item = AUDIENCE_DATA[audKey] || AUDIENCE_DATA.student;

  document.querySelectorAll('[data-aud]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.aud === audKey);
  });

  document.querySelectorAll('.audience-panel-target').forEach(panel => {
    const eyebrow = item.eyebrow[currentLang] || item.eyebrow.es;
    const title = item.title[currentLang] || item.title.es;
    const desc = item.desc[currentLang] || item.desc.es;
    panel.innerHTML = `
      <div>
        <div class="eyebrow"><span class="eyebrow-dot"></span>${eyebrow}</div>
        <h3 style="font-size: clamp(22px, 2.4vw, 30px); margin-bottom: 12px;">${title}</h3>
        <p style="color: var(--text-muted); font-size: 15.5px;">${desc}</p>
        <ul class="aud-features">
          ${item.bullets.map(b => `<li><span class="aud-check">✓</span><span>${b}</span></li>`).join('')}
        </ul>
        <button class="btn btn-pink btn-lg" onclick="openFlowModal('${item.ctaAction}')">${item.cta}</button>
      </div>
      <div class="aud-visual">
        <img src="${item.img}" alt="${eyebrow}">
        <div class="aud-visual-badge">
          <strong>${item.badgeLeft}</strong>
          <span style="color: var(--sand); font-weight: 700;">${item.badgeRight}</span>
        </div>
      </div>
    `;
  });
}

/* Live Cost Estimator (Proposal 2) */
function updateEstimator() {
  const cityEl = document.getElementById('estCity');
  const roomEl = document.getElementById('estRoom');
  const mealEl = document.getElementById('estMeals');
  const weeksEl = document.getElementById('estWeeks');
  const transferEl = document.getElementById('estTransfer');
  const totalEl = document.getElementById('estTotal');
  if (!cityEl || !totalEl) return;

  const baseRates = { toronto: 320, vancouver: 335, montreal: 295, calgary: 285, ottawa: 290 };
  const roomMod = roomEl.value === 'private' ? 0 : -45;
  const mealMod = mealEl.value === '3' ? 35 : mealEl.value === '2' ? 0 : -55;
  const weeks = Math.max(1, Math.min(52, parseInt(weeksEl.value || '4', 10)));
  const transfer = transferEl.checked ? 140 : 0;

  const weekly = (baseRates[cityEl.value] || 320) + roomMod + mealMod;
  const total = weekly * weeks + transfer;
  totalEl.textContent = `$${total.toLocaleString('en-CA')} CAD`;
}

/* FAQ Accordion */
function initFaq() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');

    // Close siblings
    item.parentElement.querySelectorAll('.faq-item.open').forEach(sib => {
      sib.classList.remove('open');
      sib.querySelector('.faq-a').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
}

/* Compare Modal */
function openCompareModal() {
  document.getElementById('compareModal').classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

/* Interactive Flow Preview Modal (Student / Partner / Host) */
function openFlowModal(type) {
  const modal = document.getElementById('flowModal');
  const content = document.getElementById('flowModalContent');
  if (!modal || !content) return;

  if (type === 'student') {
    content.innerHTML = `
      <div class="eyebrow"><span class="eyebrow-dot"></span>Student Register · Flujo en 3 pasos + Pago</div>
      <h3 style="font-size: 26px; margin-bottom: 6px;">Reserva tu homestay en minutos</h3>
      <p style="color: var(--text-muted); font-size: 14px;">Vista previa interactiva del flujo conectado a <strong>iHomeHub (app.ihomehub.ca)</strong>.</p>
      <div class="flow-steps">
        <span class="flow-step-pill active">1. Sobre ti</span>
        <span class="flow-step-pill">2. Tu estancia</span>
        <span class="flow-step-pill">3. Preferencias</span>
        <span class="flow-step-pill">4. Pago (CAD)</span>
      </div>
      <div class="modal-form-grid">
        <div><label>Nombre y apellido</label><input type="text" placeholder="Ej. Sofía Hernández"></div>
        <div><label>Correo electrónico</label><input type="email" placeholder="sofia@correo.com"></div>
        <div><label>Ciudad</label><select><option>Toronto</option><option>Vancouver (por confirmar)</option><option>Montréal (por confirmar)</option><option>Calgary (por confirmar)</option><option>Ottawa (por confirmar)</option></select></div>
        <div><label>WhatsApp</label><input type="text" placeholder="+1 416-579-9541"></div>
      </div>
      <div style="background: var(--gray-light); padding: 12px 14px; border-radius: 12px; font-size: 12.5px; color: var(--text-muted); margin-bottom: 18px;">
        <strong>Métodos de pago en CAD:</strong> Tarjeta (Stripe/Moneris) · Interac e-Transfer · Transferencia internacional · Paga mi agencia.
      </div>
      <button class="btn btn-pink btn-lg" onclick="closeModal('flowModal')">Continuar a paso 2 (demo)</button>
    `;
  } else if (type === 'partner') {
    content.innerHTML = `
      <div class="eyebrow"><span class="eyebrow-dot"></span>Partner Login & Register my Agency</div>
      <h3 style="font-size: 26px; margin-bottom: 6px;">Portal de socios iHomeHub</h3>
      <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 18px;">Accede a tus tarifas netas, reservas activas y facturación, o da de alta tu agencia o escuela.</p>
      <div class="modal-form-grid">
        <div><label>Correo corporativo</label><input type="email" placeholder="partner@agency.com"></div>
        <div><label>Contraseña</label><input type="password" placeholder="••••••••"></div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
        <button class="btn btn-purple" onclick="closeModal('flowModal')">Log in (demo)</button>
        <button class="btn btn-outline-navy" onclick="closeModal('flowModal')">Register my agency</button>
      </div>
    `;
  } else {
    content.innerHTML = `
      <div class="eyebrow"><span class="eyebrow-dot"></span>Become a Host · Solicitud de familia</div>
      <h3 style="font-size: 26px; margin-bottom: 6px;">Conviértete en familia anfitriona</h3>
      <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 18px;">Completa tus datos y un coordinador de iHomestay agendará una visita a tu hogar.</p>
      <div class="modal-form-grid">
        <div><label>Nombre completo</label><input type="text" placeholder="Ej. David & Maria Smith"></div>
        <div><label>Código postal</label><input type="text" placeholder="M5N 1A4"></div>
        <div><label>Cuartos disponibles</label><select><option>1 cuarto</option><option>2 cuartos</option><option>3+ cuartos</option></select></div>
        <div><label>¿Baño privado?</label><select><option>Sí</option><option>No (compartido)</option></select></div>
      </div>
      <button class="btn btn-pink btn-lg" onclick="closeModal('flowModal')">Submit host application (demo)</button>
    `;
  }

  modal.classList.add('open');
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  initFaq();
  renderAudience('student');
  updateEstimator();

  document.querySelectorAll('#estCity, #estRoom, #estMeals, #estWeeks, #estTransfer').forEach(el => {
    el.addEventListener('change', updateEstimator);
    el.addEventListener('input', updateEstimator);
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.remove('open');
    });
  });

  // Restore hash proposal if present
  const m = window.location.hash.match(/propuesta-([123])/);
  if (m) setProposal(m[1]);
});
