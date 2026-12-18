import { useRef, useState } from 'react';
import { trackTrial } from './trialAnalytics';
import CookieBanner from './CookieBanner';

const registerUrl = 'https://socios.nitoapp.online/login?action=register&flow=club_trial';
const contactUrl = 'https://wa.me/5491155144268?text=Hola%2C%20quiero%20conocer%20Nito%20Socios';
const demoUrl = `https://wa.me/5491155144268?text=${encodeURIComponent('Hola, quiero agendar una demo de Nito Socios para mi club. ¿Qué horarios tienen disponibles?')}`;

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>{name}</span>;
}
function Start({ children = 'Probar 30 días gratis', className = '', placement, secondary = false }: { children?: React.ReactNode; className?: string; placement: string; secondary?: boolean }) {
  const track = () => {
    const analytics = window as Window & { dataLayer?: Record<string, unknown>[] };
    analytics.dataLayer?.push({ event: 'registration_click', placement });
    trackTrial('trial_signup_click', placement);
  };
  return <a className={secondary ? 'text-link' : `button primary ${className}`} href={registerUrl} onClick={track}>{children}<Icon name="arrow_forward" /></a>;
}
function Demo({ placement }: { placement: string }) {
  const track = () => {
    const analytics = window as Window & { dataLayer?: Record<string, unknown>[] };
    analytics.dataLayer?.push({ event: 'demo_whatsapp_click', placement });
  };
  return (
    <a className="button primary" href={demoUrl} onClick={track} target="_blank" rel="noopener noreferrer">
      Agendá una demo <Icon name="north_east" />
    </a>
  );
}
function Brand() {
  return <a className="brand" href="#inicio" aria-label="Nito Socios, inicio"><img src="/logo-new.jpeg" alt="Nito" width="52" height="55" /><span className="brand-divider" /><span>socios<span className="brand-tag">GESTIÓN SIMPLE</span></span></a>;
}
const features = [
  { icon: 'group', title: 'Cada socio, en su lugar.', text: 'Datos, actividades y estado de cuenta. Encontrá lo que necesitás sin buscar entre planillas.', label: 'SOCIOS Y ACTIVIDADES' },
  { icon: 'account_balance_wallet', title: 'Sabé qué cobraste. Y qué falta.', text: 'Registrá pagos, consultá cuotas pendientes y cerrá la caja con toda la información a mano.', label: 'CUOTAS Y CAJA' },
  { icon: 'chat', title: 'Recordatorios más simples.', text: 'Abrí WhatsApp con el mensaje preparado para cada socio. Revisalo y envialo con tu toque personal.', label: 'COMUNICACIÓN' },
];
const plans = [
  { name: 'Estudio', desc: 'Para gimnasios, academias y estudios.', price: '24.000', features: ['Hasta 200 socios activos', 'Personalización con tu logo', 'Reservas y turnos', 'Reportes y WhatsApp directo'] },
  { name: 'Club', desc: 'Para clubes con varias actividades.', price: '45.000', features: ['Socios y disciplinas ilimitados', 'Caja, arqueos y rendiciones', 'Portal del socio y acceso QR / DNI', 'Canchas, torneos y liquidación de staff'] },
  { name: 'Club Pro', desc: 'Para sumar cobros online y recurrentes.', price: '74.900', features: ['Todo lo incluido en Club', 'Cobros online con Mercado Pago', 'Débito automático recurrente', 'Pago desde el portal del socio'] },
];
const faqs = [
  ['¿Cómo empiezo?', 'Podés agendar una demo por WhatsApp y te acompañamos a configurar Nito para tu club. También podés crear tu cuenta y probarlo durante 30 días sin tarjeta de crédito.'],
  ['¿Sirve para mi gimnasio o academia?', 'Sí. Nito está pensado para clubes, gimnasios, estudios y academias que necesitan organizar socios o alumnos, actividades y cuotas en un solo lugar.'],
  ['¿Los WhatsApp se envían automáticamente?', 'Vos controlás el envío. Nito prepara el recordatorio y abre la conversación de WhatsApp para que puedas revisarlo antes de enviarlo.'],
  ['¿Necesito instalar algo?', 'No. Accedés desde el navegador de tu computadora o celular, con conexión a internet.'],
  ['¿Cuál es la diferencia entre los planes?', 'Estudio incluye hasta 200 socios. Club suma socios ilimitados y herramientas para instituciones con varias actividades. Club Pro agrega cobros online y débito recurrente con Mercado Pago.'],
];
function Dashboard() {
  return <div className="product-scene" aria-label="Vista ilustrativa del panel de Nito, con datos de ejemplo">
    <div className="scene-topline"><span><i /> Todo tu club, conectado</span><span>NITO SOCIOS</span></div>
    <div className="dashboard">
      <aside className="dash-sidebar"><img src="/logo-new.jpeg" alt="" /><div className="side-active"><Icon name="space_dashboard" />Resumen</div>{[['group', 'Socios'], ['payments', 'Cuotas'], ['account_balance_wallet', 'Caja'], ['calendar_month', 'Actividades']].map(([icon, name]) => <div key={name}><Icon name={icon} />{name}</div>)}<small>CLUB DEMO<Icon name="expand_more" /></small></aside>
      <div className="dash-main"><div className="dash-heading"><div><span>Tu club, de un vistazo</span><h3>Buen día, equipo <span>☀</span></h3></div><span className="month">Este mes <Icon name="expand_more" /></span></div>
        <div className="metrics"><div><span>Socios activos</span><strong>248</strong><small><i /> Tu comunidad en movimiento</small></div><div><span>Cobrado este mes</span><strong>$1.845.000</strong><small><Icon name="check_circle" /> Pagos registrados</small></div></div>
        <div className="chart"><div><strong>Ingresos del mes</strong><span>Resumen de caja</span></div><div className="bars">{[35, 49, 42, 67, 57, 76, 65, 88, 78, 96, 85, 100].map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}</div><div className="chart-axis"><span>Semana 1</span><span>Semana 2</span><span>Semana 3</span><span>Semana 4</span></div></div>
        <div className="members-title"><strong>Últimos movimientos</strong><span>Ver todos →</span></div>
        {[['LM', 'Lucía Martínez', 'Cuota mensual', 'Al día'], ['TG', 'Tomás García', 'Cuota mensual', 'Pendiente'], ['SP', 'Sofía Pérez', 'Cuota mensual', 'Al día']].map(([initials, name, detail, status]) => <div className="member" key={name}><span className="avatar">{initials}</span><div><strong>{name}</strong><small>{detail}</small></div><span className={`status ${status === 'Pendiente' ? 'pending' : ''}`}>{status}</span></div>)}
      </div>
    </div>
    <div className="payment-note"><span className="payment-icon"><Icon name="check" /></span><div><strong>Un pago más. Todo actualizado.</strong><span>Cuota registrada en la caja del club</span></div><Icon name="notifications_active" /></div>
    <p className="demo-caption">Vista ilustrativa · Datos de ejemplo</p>
  </div>;
}
function CuotasDemo() {
  const started = useRef(false);
  return (
    <section className="container cuotas-demo" id="ver-cuotas" aria-labelledby="cuotas-demo-title">
      <div className="cuotas-demo-copy">
        <h2 id="cuotas-demo-title">Mirá cómo encontrar las cuotas vencidas</h2>
        <p>En 25 segundos vas a ver cómo filtrar los vencidos, buscar a un socio y consultar el importe en su ficha.</p>
        <Start placement="cuotas_demo">Probar con mi club</Start>
        <p className="cuotas-demo-note">30 días gratis, sin tarjeta.</p>
        <a className="text-link" href={contactUrl} onClick={() => trackTrial('trial_help_click', 'cuotas_demo')}>Quiero ayuda para empezar <Icon name="north_east" /></a>
      </div>
      <video
        aria-label="Demostración de Nito con cuotas y socios de ejemplo"
        controls
        playsInline
        preload="none"
        poster="/nito-demo-cuotas-portada.png"
        width="1080"
        height="1920"
        onPlay={() => {
          if (started.current) return;
          started.current = true;
          trackTrial('trial_demo_play', 'cuotas_demo');
        }}
      >
        <source src="/nito-demo-cuotas.mp4" type="video/mp4" />
        <a href="/nito-demo-cuotas.mp4">Ver el video de cuotas vencidas</a>
      </video>
    </section>
  );
}

export function NitoLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <header className="header"><div className="container nav-wrap"><Brand /><nav aria-label="Navegación principal" className={menuOpen ? 'nav open' : 'nav'}>{[['#funcionalidades', 'Qué podés hacer'], ['#como-funciona', 'Cómo funciona'], ['#precios', 'Planes'], ['#formativo', 'Formativo']].map(([href, text]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{text}</a>)}</nav><div className="nav-actions"><a className="login" href="https://socios.nitoapp.online/login">Ingresar <Icon name="north_east" /></a><Start placement="header">Empezar gratis</Start><button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button></div></div></header>
    <main id="contenido"><section className="hero" id="inicio"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="live-dot" /> MENOS ADMINISTRACIÓN. MÁS CLUB.</div><h1>Software de gestión para <span>clubes deportivos.</span></h1><p>Ordená el padrón, las cuotas, la caja y las reservas de tu club en un solo lugar. Te acompañamos desde la configuración inicial hasta que tu equipo lo use en el día a día.</p><div className="hero-buttons"><Demo placement="hero" /><Start placement="hero" secondary /><a className="text-link hero-demo-link" href="#ver-cuotas" onClick={() => trackTrial('trial_demo_click', 'hero')}>Ver cuotas en acción <Icon name="play_circle" /></a></div><div className="reassurance"><span><Icon name="check" /> Sin tarjeta de crédito</span><span><Icon name="check" /> 30 días para probarlo</span></div></div><Dashboard /></div><div className="container audience"><span>PENSADO PARA<br /><strong>TU COMUNIDAD</strong></span><div><Icon name="sports_soccer" />Clubes deportivos</div><div><Icon name="fitness_center" />Gimnasios</div><div><Icon name="self_improvement" />Estudios y academias</div><div><Icon name="sports_tennis" />Complejos deportivos</div></div></section>
    <CuotasDemo />
    <section className="section container" id="funcionalidades"><div className="section-heading"><div><span className="eyebrow">ORDEN PARA TU DÍA A DÍA</span><h2>Todo lo que necesitás.<br />Todo en el mismo lugar.</h2></div><p>Menos tiempo cruzando información.<br />Más claridad para tomar decisiones.</p></div><div className="features">{features.map(feature => <article className="feature" key={feature.title}><div className="feature-icon"><Icon name={feature.icon} /></div><span className="eyebrow">{feature.label}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></section>
    <section className="container sector-section" aria-labelledby="sectores-titulo"><div className="center-heading"><span className="eyebrow">UNA GESTIÓN QUE ACOMPAÑA TU ACTIVIDAD</span><h2 id="sectores-titulo">Tu comunidad tiene su forma de moverse.<br />Nito te ayuda a organizarla.</h2></div><div className="sector-grid"><article><Icon name="sports_soccer" /><h3>Software de gestión para clubes deportivos</h3><p>Centralizá el padrón de socios y las disciplinas de tu institución. Consultá el estado de las cuotas, registrá los pagos y revisá la caja sin cruzar varias planillas.</p><p>Para clubes con varias actividades, el plan Club suma socios y disciplinas ilimitados, reservas de canchas, torneos y herramientas para el equipo de trabajo.</p><a className="text-link" href="#precios">Ver planes para clubes <Icon name="arrow_forward" /></a></article><article><Icon name="fitness_center" /><h3>Sistema de gestión para gimnasios y academias</h3><p>Organizá los datos de tus alumnos, sus actividades y las cuotas mensuales. Identificá pagos pendientes y prepará recordatorios por WhatsApp para revisarlos antes de enviar.</p><p>El plan Estudio permite gestionar hasta 200 socios activos e incluye reservas, turnos y reportes. Accedé desde el navegador de tu computadora o celular.</p><a className="text-link" href="#precios">Ver planes para gimnasios <Icon name="arrow_forward" /></a></article></div></section>
    <section className="workflow" id="como-funciona" aria-labelledby="implementacion-titulo">
      <div className="container workflow-grid">
        <div>
          <h2 id="implementacion-titulo">Te acompañamos a poner Nito en marcha en tu club</h2>
          <p>Trabajamos con vos y con el equipo que administra el club, desde la primera demo hasta el uso diario.</p>
          <Demo placement="implementation" />
        </div>
        <div className="steps">
          {[
            ['01', 'Vemos cómo trabaja tu club', 'En la demo repasamos cómo manejan hoy el padrón, las cuotas y la caja.'],
            ['02', 'Configuramos Nito juntos', 'Te ayudamos a organizar los socios, las actividades y las cuotas según cómo funciona tu club.'],
            ['03', 'Acompañamos a tu equipo', 'Repasamos las tareas del día a día, como registrar pagos, revisar pendientes y cerrar la caja.'],
          ].map(([number, title, text]) => (
            <div className="step" key={title}>
              <span aria-hidden="true">{number}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section container" id="precios"><div className="center-heading"><span className="eyebrow">UN PLAN PARA CADA ETAPA</span><h2>Primero probalo.<br />Después, elegí cómo seguir.</h2><p>30 días gratis, sin tarjeta de crédito.</p></div><div className="plans">{plans.map((plan, index) => <article className={`plan ${index === 1 ? 'featured' : ''}`} key={plan.name}>{index === 1 && <span className="plan-ribbon">PARA UN CLUB EN MOVIMIENTO</span>}<h3>{plan.name}</h3><p>{plan.desc}</p><div className="price">${plan.price}<span>ARS / mes</span></div><Start placement={`plan_${plan.name}`}>Probar gratis</Start><div className="plan-rule" /><ul>{plan.features.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul></article>)}</div><p className="pricing-note">¿Tenés varias sedes o necesitás ayuda para elegir? <a href={contactUrl} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp <Icon name="north_east" /></a></p></section>
    <section className="container landing-resources" id="recursos">
      <h2>Recursos para administrar tu club</h2>
      <div className="sector-grid">
        <article><h3>Gestión de cuotas</h3><p>Organizá los vencimientos, los cobros y el seguimiento de pagos.</p><a className="text-link" href="/gestion-de-cuotas/">Ver la guía de cuotas <Icon name="arrow_forward" /></a></article>
        <article><h3>Importación del padrón</h3><p>Prepará tu planilla de socios o alumnos y revisá los datos antes de migrarlos.</p><a className="text-link" href="/importar-padron-de-socios/">Ver la guía de importación <Icon name="arrow_forward" /></a></article>
      </div>
    </section>
    <section className="container formativo-section" id="formativo" aria-labelledby="formativo-title">
      <div className="formativo-panel">
        <img className="formativo-mark" src="/isologo-formativo.jpeg" alt="" width="112" height="112" loading="lazy" />
        <div>
          <h2 id="formativo-title">Formativo by Nito</h2>
          <p>Buenas prácticas para profes y familias que acompañan a chicos y chicas en el deporte. Ideas para el próximo entrenamiento, la charla después de un partido y las situaciones de todos los días en el club.</p>
          <a className="text-link" href="/formativo/">Conocé Formativo <Icon name="arrow_forward" /></a>
        </div>
      </div>
    </section>
    <section className="section faq-section container" id="preguntas-frecuentes"><div><span className="eyebrow">ANTES DE EMPEZAR</span><h2>Las dudas,<br />sobre la mesa.</h2><p>Si necesitás una mano,<br /><a href={contactUrl} target="_blank" rel="noopener noreferrer">estamos del otro lado.</a></p></div><div className="faqs">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="add" /></summary><p>{answer}</p></details>)}</div></section>
    <section className="container final-section"><div className="final-cta"><div><span className="eyebrow">TU CLUB. TU GENTE. TU TIEMPO.</span><h2>La próxima etapa de tu club<br />empieza con más orden.</h2><p>Contanos cómo administran hoy tu club y vemos juntos cómo usar Nito.</p></div><div><Demo placement="final" /><span className="final-note">Coordinamos por WhatsApp</span></div></div></section></main>
    <footer className="container footer"><div><Brand /><p>Más simple para vos. Mejor para tu club.</p><small>© {new Date().getFullYear()} Nito Socios.</small></div><div className="footer-links"><a href="/formativo/">Formativo by Nito</a><a href="/legales/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Términos y condiciones</a><a href="/legales/politica-de-privacidad/" target="_blank" rel="noopener noreferrer">Política de privacidad</a><a href={contactUrl} target="_blank" rel="noopener noreferrer">Contacto y soporte <Icon name="north_east" /></a></div></footer><CookieBanner />
  </>;
}
