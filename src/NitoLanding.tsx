import { useState } from 'react';
import CookieBanner from './CookieBanner';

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
const features = [
  { icon: 'group', title: 'Cada socio, en su lugar.', text: 'Pases, actividades adicionales y descuentos familiares. Revisá el desglose de la cuota antes de guardar los cambios.', label: 'SOCIOS Y ACTIVIDADES' },
  { icon: 'account_balance_wallet', title: 'Sabé qué cobraste. Y qué falta.', text: 'Registrá pagos, consultá cuotas pendientes y cerrá la caja con toda la información a mano.', label: 'CUOTAS Y CAJA' },
  { icon: 'chat', title: 'Recordatorios más simples.', text: 'Abrí WhatsApp con el mensaje preparado para cada socio. Revisalo y envialo con tu toque personal.', label: 'COMUNICACIÓN' },
  { icon: 'how_to_reg', title: 'Asistencia desde el celular.', text: 'Los profesores eligen su disciplina y marcan presentes, sin crear grupos ni horarios. Con historial de clases y respaldo local ante cortes de conexión.', label: 'PROFESORES Y ASISTENCIA' },
  { icon: 'calendar_month', title: 'Cada cancha, bien organizada.', text: 'Reservas online, turnos fijos semanales, tarifas por cancha y bloqueos. Compartí el enlace público para recibir solicitudes.', label: 'RESERVAS DE CANCHAS' },
  { icon: 'monitoring', title: 'Entendé qué pasa en cada actividad.', text: 'Clases, asistencia, inscriptos y composición de cuotas base y adicionales. Consultá los reportes y exportalos a CSV.', label: 'REPORTES DE GESTIÓN' },
  { icon: 'mark_email_read', title: 'Cuotas con seguimiento automático.', text: 'Club Pro envía recordatorios por email antes o después del vencimiento. Simulá los avisos y evitá envíos si el pago ya está registrado.', label: 'EMAIL AUTOMÁTICO · CLUB PRO' },
  { icon: 'badge', title: 'Tu club también en su celular.', text: 'Portal del socio, credencial digital y beneficios de la Red Nito. Activá el catálogo de convenios desde Ajustes > Portal.', label: 'PORTAL Y BENEFICIOS' },
  { icon: 'touch_app', title: 'Más cómodo, estés donde estés.', text: 'Navegación móvil renovada: Inicio, Socios, Asistencia y Caja a mano. El menú Más reúne el resto de las herramientas habilitadas.', label: 'GESTIÓN DESDE EL CELULAR' },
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
    ribbon: 'MÁS ELEGIDO',
    features: [
      'Todo lo de Estudio + disciplinas ilimitadas',
      'Caja, arqueos y rendiciones',
      'Portal del socio y acceso QR / DNI',
      'Canchas, torneos y liquidación de staff',
    ],
  },
  {
    name: 'Club Pro',
    desc: 'Para automatizar cobros online y reducir la morosidad.',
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
export function NitoLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<CapacityTier>('200');
  return <>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <header className="header"><div className="container nav-wrap"><Brand /><nav aria-label="Navegación principal" className={menuOpen ? 'nav open' : 'nav'}>{[['#funcionalidades', 'Qué podés hacer'], ['#como-funciona', 'Cómo funciona'], ['#precios', 'Planes'], ['#formativo', 'Formativo']].map(([href, text]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{text}</a>)}</nav><div className="nav-actions"><a className="login" href="https://socios.nitoapp.online/login">Ingresar <Icon name="north_east" /></a><Start placement="header">Empezar gratis</Start><button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button></div></div></header>
    <main id="contenido"><section className="hero" id="inicio"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="live-dot" /> MENOS ADMINISTRACIÓN. MÁS CLUB.</div><h1>Software de gestión para <span>clubes deportivos.</span></h1><p>Ordená el padrón, las cuotas, la caja y las reservas de tu club en un solo lugar. Te acompañamos en la implementación.</p><div className="hero-buttons"><Start placement="hero" /><a className="text-link" href="#como-funciona">Conocer Nito <Icon name="south_east" /></a></div><div className="reassurance"><span><Icon name="check" /> Sin tarjeta de crédito</span><span><Icon name="check" /> 30 días para probarlo</span></div></div><Dashboard /></div><div className="container audience"><span>PENSADO PARA<br /><strong>TU COMUNIDAD</strong></span><div><Icon name="sports_soccer" />Clubes deportivos</div><div><Icon name="fitness_center" />Gimnasios</div><div><Icon name="self_improvement" />Estudios y academias</div><div><Icon name="sports_tennis" />Complejos deportivos</div></div></section>
    <section className="section container" id="funcionalidades"><div className="section-heading"><div><span className="eyebrow">ORDEN PARA TU DÍA A DÍA</span><h2>Todo lo que necesitás.<br />Todo en el mismo lugar.</h2></div><p>Menos tiempo cruzando información.<br />Más claridad para tomar decisiones.</p></div><div className="features">{features.map(feature => <article className="feature" key={feature.title}><div className="feature-icon"><Icon name={feature.icon} /></div><span className="eyebrow">{feature.label}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></section>
    <section className="container sector-section" aria-labelledby="sectores-titulo"><div className="center-heading"><span className="eyebrow">UNA GESTIÓN QUE ACOMPAÑA TU ACTIVIDAD</span><h2 id="sectores-titulo">Tu comunidad tiene su forma de moverse.<br />Nito te ayuda a organizarla.</h2></div><div className="sector-grid"><article><Icon name="sports_soccer" /><h3>Software de gestión para clubes deportivos</h3><p>Centralizá el padrón de socios y las disciplinas de tu institución. Consultá el estado de las cuotas, registrá los pagos y revisá la caja sin cruzar varias planillas.</p><p>Para clubes con varias actividades, el plan Club suma tramos de hasta 1.000 socios activos, disciplinas ilimitadas, reservas de canchas, torneos y herramientas para el equipo de trabajo.</p><a className="text-link" href="#precios">Ver planes para clubes <Icon name="arrow_forward" /></a></article><article><Icon name="fitness_center" /><h3>Sistema de gestión para gimnasios y academias</h3><p>Organizá los datos de tus alumnos, sus actividades y las cuotas mensuales. Identificá pagos pendientes y prepará recordatorios por WhatsApp para revisarlos antes de enviar.</p><p>El plan Estudio permite gestionar hasta 200 socios activos e incluye reservas, turnos y reportes. Accedé desde el navegador de tu computadora o celular.</p><a className="text-link" href="#precios">Ver planes para gimnasios <Icon name="arrow_forward" /></a></article></div></section>
    <section className="workflow" id="como-funciona"><div className="container workflow-grid"><div><span className="eyebrow">UN CAMBIO QUE SE NOTA</span><h2>De “¿quién pagó?”<br />a tenerlo todo claro.</h2><p>No necesitás cambiar tu forma de trabajar de un día para el otro. Empezá por lo esencial y sumá herramientas a medida que las necesitás.</p><Start placement="workflow">Crear mi cuenta gratis</Start></div><div className="steps">{[['01', 'Creá el espacio de tu club', 'Registrá tu institución y organizá tus actividades.'], ['02', 'Sumá a tus socios', 'Centralizá sus datos y tené sus cuotas a mano.'], ['03', 'Tomá el control de tus cobros', 'Registrá pagos, revisá pendientes y consultá tu caja.']].map(([number, title, text]) => <div className="step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
    <section className="section container" id="precios">
      {(() => {
        const activeOption = capacityOptions.find(o => o.value === selectedTier) ?? capacityOptions[0];
        const visiblePlans = plans.filter(p => !p.maxTier || p.maxTier === selectedTier);
        return <>
          <div className="center-heading">
            <span className="eyebrow">UN PLAN PARA CADA ETAPA</span>
            <h2>Primero probalo.<br />Después, elegí cómo seguir.</h2>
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
                  {plan.ribbon && <span className="plan-ribbon">{plan.ribbon}</span>}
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
              <span className="eyebrow">INSTITUCIONAL · MÁS DE 1.000 SOCIOS</span>
              <h3>Institucional</h3>
              <p>Para instituciones con más de 1.000 socios o necesidades de operación en varias sedes. Desarrollamos una propuesta comercial adaptada a tu organización.</p>
            </div>
            <a className="institutional-cta" href={contactUrl} target="_blank" rel="noopener noreferrer">Solicitar propuesta <Icon name="north_east" /></a>
          </div>
          <p className="pricing-note">¿Necesitás ayuda para elegir o querés cotizar pago anual? <a href={contactUrl} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp <Icon name="north_east" /></a></p>
        </>;
      })()}
    </section>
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
    <section className="container final-section"><div className="final-cta"><div><span className="eyebrow">TU CLUB. TU GENTE. TU TIEMPO.</span><h2>La próxima etapa de tu club<br />empieza con más orden.</h2><p>Probá Nito con tu actividad y descubrí una gestión más simple.</p></div><div><Start placement="final" /><span className="final-note">30 días gratis · Sin tarjeta de crédito</span></div></div></section></main>
    <footer className="container footer"><div><Brand /><p>Más simple para vos. Mejor para tu club.</p><small>© {new Date().getFullYear()} Nito Socios.</small></div><div className="footer-links"><a href="/formativo/">Formativo by Nito</a><a href="/legales/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Términos y condiciones</a><a href="/legales/politica-de-privacidad/" target="_blank" rel="noopener noreferrer">Política de privacidad</a><a href={contactUrl} target="_blank" rel="noopener noreferrer">Contacto y soporte <Icon name="north_east" /></a></div></footer><CookieBanner />
  </>;
}
