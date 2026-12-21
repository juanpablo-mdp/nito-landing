import { useState } from 'react';
import { ProductTour } from './ProductTour';
import CookieBanner from './CookieBanner';
import './landing-editorial.css';
import './landing-header.css';

const registerUrl = 'https://socios.nitoapp.online/login?action=register';
const contactUrl = 'https://wa.me/5491155144268?text=Hola%2C%20quiero%20conocer%20Nito%20Socios';
function Icon({ name, className = '' }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>{name}</span>;
}
function Start({ children = 'Probar 30 días gratis', className = '', placement }: { children?: React.ReactNode; className?: string; placement: string }) {
  const track = () => {
    const analytics = window as Window & { dataLayer?: Record<string, unknown>[] };
    analytics.dataLayer?.push({ event: 'registration_click', placement });
  };
  return <a className={`button primary ${className}`} href={registerUrl} onClick={track}>{children}<Icon name="arrow_forward" /></a>;
}
function Brand() {
  return <a className="brand" href="#inicio" aria-label="Nito Socios, inicio"><img src="/logo-new.jpeg" alt="Nito" width="52" height="55" /><span className="brand-divider" /><span>socios<span className="brand-tag">GESTIÓN SIMPLE</span></span></a>;
}
const clubDay = [
  {
    role: 'Secretaría', title: 'Abrir las inscripciones',
    text: 'Compartí un formulario y revisá en Nito las solicitudes que mandan las familias.',
    link: 'Ver cómo se inscriben', photo: '/vida-club/dirigentes.jpg', alt: 'Equipo de un club reunido en su sede.',
  },
  {
    role: 'Profes', title: 'Empezar el entrenamiento',
    text: 'Pasá lista desde el celular y consultá el historial de tus clases.',
    link: 'Ver cómo se toma asistencia', photo: '/vida-club/profe.jpg', alt: 'Un profe charla con su equipo en la cancha.',
  },
  {
    role: 'Socios y familias', title: 'Hacer planes en el club',
    text: 'Consultá tu credencial y los avisos del club. Si hay reservas habilitadas, encontrá un turno desde el enlace público.',
    link: 'Ver el portal y las reservas', photo: '/vida-club/familia.jpg', alt: 'Familias conversando en la tribuna de un club de barrio.',
  },
];

const setup = [
  ['Elegí por dónde empezar', 'Una colonia, una disciplina o las reservas de una cancha.'],
  ['Prepará el espacio de tu club', 'Configurá la actividad e importá el padrón desde tu planilla si ya lo tenés.'],
  ['Probalo con tu equipo', 'Compartí un enlace de inscripción o pasá lista en una clase. Te acompañamos en la puesta en marcha.'],
];

const everyday = [
  ['Socios y actividades', 'Padrón, pases, actividades adicionales y descuentos familiares.'],
  ['Canchas y torneos', 'Canchas, tarifas, turnos fijos y bloqueos. El módulo de torneos está disponible según el plan.'],
  ['Cuotas, caja y reportes', 'Registro de pagos, reportes por actividad y cierre de caja según el plan.'],
  ['Comunicación', 'Avisos en el portal y mensajes de WhatsApp preparados para que los revises antes de enviar. Club Pro incluye recordatorios por correo.'],
];

type CapacityTier = '200' | '500' | '1000';
const capacityOptions: { value: CapacityTier; label: string; range: string; limitLabel: string }[] = [
  { value: '200', label: 'Hasta 200 socios', range: 'Hasta 200 socios activos', limitLabel: 'Hasta 200 socios activos' },
  { value: '500', label: 'Hasta 500 socios', range: '201 a 500 socios activos', limitLabel: 'Hasta 500 socios activos' },
  { value: '1000', label: 'Hasta 1.000 socios', range: '501 a 1.000 socios activos', limitLabel: 'Hasta 1.000 socios activos' },
];
const tierPrices: Record<'Club' | 'Club Pro', Record<CapacityTier, string>> = {
  Club: { '200': '45.000', '500': '69.000', '1000': '99.000' },
  'Club Pro': { '200': '74.900', '500': '98.900', '1000': '128.900' },
};
const plans = [
  {
    name: 'Estudio',
    desc: 'Para gimnasios, academias y estudios.',
    price: '24.000',
    tiered: false,
    maxTier: '200' as CapacityTier,
    features: [
      'Hasta 200 socios activos',
      'Padrón, cuotas y seguimiento de pagos',
      'Reservas, turnos y tu logo',
      'Reportes y WhatsApp directo',
    ],
  },
  {
    name: 'Club',
    desc: 'Para clubes con varias actividades y equipo.',
    price: '45.000',
    tiered: true,
    featured: true,
    features: [
      'Todo lo de Estudio + disciplinas ilimitadas',
      'Caja, arqueos y rendiciones',
      'Portal del socio y acceso QR / DNI',
      'Canchas, torneos y liquidación de staff',
    ],
  },
  {
    name: 'Club Pro',
    desc: 'Para sumar pagos online y automatizar avisos por correo.',
    price: '74.900',
    tiered: true,
    features: [
      'Todo lo incluido en Club',
      'Cobros online con Mercado Pago',
      'Débito automático recurrente',
      'Pago directo desde el portal del socio',
      'Recordatorios automáticos por email',
    ],
  },
];
const faqs = [
  ['¿Cómo empiezo?', 'Creá tu cuenta, completá los datos de tu institución y empezá a cargar tus socios y actividades. Tenés 30 días para probar Nito sin tarjeta de crédito.'],
  ['¿Sirve para mi gimnasio o academia?', 'Sí. Nito está pensado para clubes, gimnasios, estudios y academias que necesitan organizar socios o alumnos, actividades y cuotas en un solo lugar.'],
  ['¿Los WhatsApp se envían automáticamente?', 'Vos controlás el envío. Nito prepara el recordatorio y abre la conversación de WhatsApp para que puedas revisarlo antes de enviarlo.'],
  ['¿Puedo automatizar los recordatorios de cuotas por email?', 'Sí, con Club Pro. Podés enviar avisos por cuotas próximas a vencer o vencidas y revisar los destinatarios en modo simulación antes de activar los envíos. Nito vuelve a comprobar la cuota antes de enviar: si el pago ya figura registrado, descarta el correo. Los pagos en efectivo o transferencia deben estar cargados para ser considerados.'],
  ['¿Los profesores pueden tomar asistencia desde el celular?', 'Sí. El profesor selecciona la disciplina o membresía asignada en Staff y accede a los alumnos habilitados. Puede marcar presentes, guardar y consultar el historial de clases sin configurar previamente horarios ni grupos. La disponibilidad depende del plan y los permisos de la cuenta.'],
  ['¿Qué información muestran los nuevos reportes?', 'Podés consultar clases registradas, asistencias totales y promedio por clase, con filtros por fecha y disciplina y exportación CSV. También hay nóminas por actividad, recaudación estimada y distribución entre cuotas base y adicionales. Los importes estimados no equivalen a dinero efectivamente cobrado.'],
  ['¿Nito sirve para gestionar reservas de canchas?', 'Sí. Podés configurar canchas, horarios y tarifas, organizar turnos fijos semanales, bloquear fechas y compartir un enlace público para recibir solicitudes. Las reservas están incluidas desde Estudio.'],
  ['¿Necesito instalar algo?', 'No. Accedés desde el navegador de tu computadora o celular, con conexión a internet.'],
  ['¿Cuál es la diferencia entre los planes?', 'Estudio incluye hasta 200 socios activos, reservas y reportes. Club suma tramos de hasta 200, 500 o 1.000 socios activos, disciplinas ilimitadas, caja, arqueos, portal, recepción, Staff y torneos. Club Pro agrega cobros online y débito recurrente con Mercado Pago, además de recordatorios automáticos de cuotas por email. Para instituciones con más de 1.000 socios activos o varias sedes ofrecemos una propuesta Institucional a medida.'],
];
export function NitoLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tourSelection, setTourSelection] = useState({ active: 0, step: 0 });
  const [selectedTier, setSelectedTier] = useState<CapacityTier>('200');
  return <>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <header className="header landing-header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
      }
    }}>
      <div className="container nav-wrap">
        <a className="header-brand" href="#inicio" aria-label="Nito Socios, inicio" onClick={() => setMenuOpen(false)}>
          <img src="/nito-isotipo.png" alt="" width="42" height="42" />
          <span><strong>Nito</strong> Socios</span>
        </a>
        <nav id="landing-navigation" aria-label="Navegación principal" className={menuOpen ? 'nav open' : 'nav'}>
          {[['#funcionalidades', 'Un día de club'], ['#como-funciona', 'Cómo empezar'], ['#precios', 'Planes'], ['#formativo', 'Formativo']]
            .map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="mobile-login" href="https://socios.nitoapp.online/login">Ingresar <Icon name="north_east" /></a>
        </nav>
        <div className="nav-actions">
          <a className="login" href="https://socios.nitoapp.online/login">Ingresar <Icon name="north_east" /></a>
          <Start placement="header">Empezar gratis</Start>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-controls="landing-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
    <main id="contenido">
      <section className="landing-intro" id="inicio">
        <div className="container intro-grid">
          <div className="intro-copy">
            <p className="intro-label">Gestión para clubes deportivos y sociales</p>
            <h1>Organizá las actividades de tu club <span>y hacé más fácil participar.</span></h1>
            <p>Reuní inscripciones, asistencia y socios en un mismo lugar. Así, secretaría, profes y familias tienen la información que necesitan.</p>
            <div className="intro-actions">
              <a className="button intro-tour-link" href="#recorrido">Ver Nito en acción <Icon name="arrow_downward" /></a>
              <Start placement="hero">Probar 30 días gratis</Start>
            </div>
            <p className="intro-note">Sin tarjeta · Te acompañamos en la puesta en marcha</p>
          </div>
          <ProductTour selection={tourSelection} onSelect={setTourSelection} />
        </div>
      </section>
      <section className="container club-day" id="funcionalidades" aria-labelledby="club-day-title">
        <div className="club-day-heading">
          <h2 id="club-day-title">Un día de club</h2>
          <p>Desde la primera inscripción hasta la última clase.</p>
        </div>
        <div className="club-day-grid">
          {clubDay.map((scene, index) => (
            <article className="club-day-story" key={scene.role}>
              <img src={scene.photo} alt={scene.alt} width="1120" height="624" loading="lazy" decoding="async" />
              <div className="club-day-copy">
                <span>{scene.role}</span>
                <h3>{scene.title}</h3>
                <p>{scene.text}</p>
                <a href="#recorrido" onClick={() => setTourSelection({ active: index, step: 0 })}>{scene.link}<Icon name="arrow_outward" /></a>
              </div>
            </article>
          ))}
        </div>
        <details className="toolbox">
          <summary>Más herramientas para administrar tu club <Icon name="add" /></summary>
          <dl>{everyday.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
        </details>
      </section>

      <section className="implementation" id="como-funciona" aria-labelledby="implementation-title">
        <div className="container implementation-grid">
          <div className="implementation-copy">
            <h2 id="implementation-title">La prueba empieza con una actividad</h2>
            <p>Elegí una tarea que tu club ya hace. Con eso alcanza para empezar a probar Nito.</p>
            <Start placement="workflow">Crear mi cuenta gratis</Start>
            <a className="implementation-contact" href={contactUrl} target="_blank" rel="noopener noreferrer">Hablar sobre mi club <Icon name="north_east" /></a>
          </div>
          <ol className="implementation-steps">
            {setup.map(([title, description], index) => (
              <li key={title}><span aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container club-case" aria-labelledby="club-case-title">
        <div className="club-case-panel">
          <div>
            <p className="club-case-label">Caso de uso · Mar del Plata</p>
            <h2 id="club-case-title">De las preinscripciones al padrón de la escuela</h2>
            <p>Una escuela de tenis usó las preinscripciones de Nito para reunir los datos de sus alumnos. Después de la prueba, siguió usando Nito.</p>
          </div>
          <div className="club-case-guide">
            <Icon name="table_view" />
            <h3>¿Ya tenés una planilla?</h3>
            <p>Prepará el padrón con la plantilla de importación y revisá qué datos conviene cargar primero.</p>
            <a href="/importar-padron-de-socios/">Ver la guía de importación <Icon name="arrow_forward" /></a>
          </div>
        </div>
      </section>
    <section className="section container landing-pricing" id="precios" aria-labelledby="pricing-title">
      {(() => {
        const activeOption = capacityOptions.find(o => o.value === selectedTier) ?? capacityOptions[0];
        const visiblePlans = plans.filter(p => !p.maxTier || p.maxTier === selectedTier);
        return <>
          <div className="center-heading">
            <h2 id="pricing-title">Elegí el plan para tu institución</h2>
            <p>30 días gratis, sin tarjeta de crédito y con acompañamiento de implementación.</p>
            <div className="tier-picker">
              <span className="tier-picker-label">¿Cuántos socios activos tiene tu institución?</span>
              <div className="tier-toggle" role="group" aria-label="Selector de capacidad de socios activos">
                {capacityOptions.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selectedTier === opt.value}
                    className={selectedTier === opt.value ? 'tier-btn active' : 'tier-btn'}
                    onClick={() => setSelectedTier(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {selectedTier !== '200' && (
                <p className="tier-picker-hint">Mostrando planes disponibles para {activeOption.range.toLowerCase()}.</p>
              )}
            </div>
          </div>
          <div className={`plans ${visiblePlans.length === 2 ? 'plans--two' : ''}`}>
            {visiblePlans.map(plan => {
              const displayPrice = plan.tiered ? tierPrices[plan.name as 'Club' | 'Club Pro'][selectedTier] : plan.price;
              const capacityText = plan.tiered ? activeOption.range : 'Hasta 200 socios activos';
              const planFeatures = plan.name === 'Club' ? [activeOption.limitLabel, ...plan.features] : plan.features;
              return (
                <article className={`plan ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                  <h3>{plan.name}</h3>
                  <p>{plan.desc}</p>
                  <div className="price">${displayPrice}<span>ARS / mes</span></div>
                  <p className="plan-capacity">{capacityText}</p>
                  <Start placement={`plan_${plan.name}_${plan.tiered ? selectedTier : '200'}`}>Probar gratis</Start>
                  <div className="plan-rule" />
                  <ul>{planFeatures.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>
                </article>
              );
            })}
          </div>
          <div className="institutional-card">
            <div className="institutional-copy">
              <h3>Institucional</h3>
              <p>Para instituciones con más de 1.000 socios o necesidades de operación en varias sedes. Desarrollamos una propuesta comercial adaptada a tu organización.</p>
            </div>
            <a className="institutional-cta" href={contactUrl} target="_blank" rel="noopener noreferrer">Solicitar propuesta <Icon name="north_east" /></a>
          </div>
          <p className="pricing-note">¿Necesitás ayuda para elegir o querés cotizar pago anual? <a href={contactUrl} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp <Icon name="north_east" /></a></p>
        </>;
      })()}
    </section>
      <section className="container formativo-section editorial-formativo" id="formativo" aria-labelledby="formativo-title">
        <div className="formativo-panel">
          <img className="formativo-mark" src="/isologo-formativo.jpeg" alt="" width="112" height="112" loading="lazy" />
          <div>
            <h2 id="formativo-title">Formativo by Nito</h2>
            <p>Ideas para el próximo entrenamiento y para las charlas que siguen después del partido. Recursos para profes y familias que acompañan a chicos y chicas en el deporte.</p>
            <p className="formativo-status">En prueba con algunos clubes.</p>
            <a className="text-link" href="/formativo/">Conocé Formativo <Icon name="arrow_forward" /></a>
          </div>
        </div>
      </section>
      <section className="section faq-section container editorial-faq" id="preguntas-frecuentes" aria-labelledby="faq-title">
        <div><h2 id="faq-title">Preguntas frecuentes</h2><p>¿Tenés otra consulta? <a href={contactUrl} target="_blank" rel="noopener noreferrer">Escribinos por WhatsApp</a>.</p><a href="/gestion-de-cuotas/">Guía de gestión de cuotas</a></div>
        <div className="faqs">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="add" /></summary><p>{answer}</p></details>)}</div>
      </section>
      <section className="container final-section editorial-final" aria-labelledby="final-title">
        <div className="final-cta"><div><h2 id="final-title">Probá Nito con tu próxima actividad</h2><p>30 días gratis, sin tarjeta.</p></div><Start placement="final">Crear mi cuenta gratis</Start></div>
      </section>
    </main>
    <footer className="container footer"><div><Brand /><small>© {new Date().getFullYear()} Nito Socios.</small></div><div className="footer-links"><a href="/formativo/">Formativo by Nito</a><a href="/legales/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Términos y condiciones</a><a href="/legales/politica-de-privacidad/" target="_blank" rel="noopener noreferrer">Política de privacidad</a><a href={contactUrl} target="_blank" rel="noopener noreferrer">Contacto y soporte <Icon name="north_east" /></a></div></footer><CookieBanner />
  </>;
}
