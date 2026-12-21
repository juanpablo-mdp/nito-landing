import { useRef, type KeyboardEvent } from 'react';
import './product-tour.css';

const tours = [
  {
    id: 'inscripciones',
    label: 'Inscripciones',
    icon: 'assignment',
    caption: 'Secretaría',
    title: 'Un enlace para sumar a las familias',
    description: 'Compartí el formulario de la colonia y revisá las solicitudes que llegan a Nito.',
    scenes: [
      { label: 'Formulario', src: '/recorrido/preinscripcion.jpg', alt: 'Formulario público de preinscripción a la colonia, con selección de grupo, turno y plan.', layout: 'form' },
      { label: 'Solicitudes', src: '/recorrido/revision.jpg', alt: 'Panel de Colonias con la pestaña de preinscripciones web, los grupos y el estado de las solicitudes.', layout: 'wide' },
    ],
  },
  {
    id: 'asistencia',
    label: 'Asistencia',
    icon: 'fact_check',
    caption: 'Profes',
    title: 'Pasá lista desde el celular',
    description: 'Elegí la actividad, marcá quién vino y guardá el registro de la clase.',
    scenes: [
      { label: 'Pasar lista', src: '/recorrido/asistencia.jpg', alt: 'Pantalla móvil de asistencia con botones para marcar presentes y un contador de alumnos.', layout: 'phone' },
      { label: 'Asistencia guardada', src: '/recorrido/asistencia-guardada.jpg', alt: 'Confirmación de asistencia guardada para la actividad seleccionada.', layout: 'phone' },
    ],
  },
  {
    id: 'socios',
    label: 'Portal del socio',
    icon: 'badge',
    caption: 'Socios',
    title: 'El club también en el celular',
    description: 'Ingresá al portal para consultar la credencial y el estado de cuenta. Si el club habilitó las reservas públicas, elegí un deporte desde su enlace.',
    scenes: [
      { label: 'Ingreso al portal', src: '/recorrido/portal-socios.jpg', alt: 'Ingreso al portal de autogestión del socio con documento y contraseña.', layout: 'form' },
      { label: 'Reservas públicas', src: '/recorrido/reservas-publicas.jpg', alt: 'Pantalla pública de reservas con opciones de clase, fútbol, pádel y tenis.', layout: 'form' },
    ],
  },
];

type TourSelection = { active: number; step: number };
type ProductTourProps = { selection: TourSelection; onSelect: (selection: TourSelection) => void };

export function ProductTour({ selection: { active, step }, onSelect }: ProductTourProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const tour = tours[active];
  const scene = tour.scenes[step];

  function selectTour(index: number) {
    if (index === active) return;
    onSelect({ active: index, step: 0 });
  }

  function handleArrow(event: KeyboardEvent<HTMLButtonElement>) {
    const last = tours.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = active === 0 ? last : active - 1; break;
      case 'ArrowRight': next = active === last ? 0 : active + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    selectTour(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="product-tour" id="recorrido" tabIndex={-1} aria-label="Nito en acción">
      <div className="tour-tabs" role="tablist" aria-label="Elegí qué querés ver">
        {tours.map(({ id, icon, label }, index) => (
          <button key={id} id={`tour-tab-${id}`} type="button" role="tab"
            ref={button => { tabs.current[index] = button; }}
            aria-selected={active === index} aria-controls={`tour-panel-${id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => selectTour(index)} onKeyDown={handleArrow}>
            <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>{label}
          </button>
        ))}
      </div>
      {tours.map(({ id }, index) => (
        <div key={id} id={`tour-panel-${id}`} className="tour-panel" role="tabpanel"
          aria-labelledby={`tour-tab-${id}`} hidden={active !== index}>
          {active === index && <>
            <div className="tour-stage">
              <div className={`tour-screen tour-screen--${scene.layout}`} key={scene.src}>
                <img src={scene.src} alt={scene.alt} fetchPriority={index === 0 && step === 0 ? 'high' : undefined} />
              </div>
              <button type="button" className="tour-zoom" onClick={() => dialog.current?.showModal()}
                aria-label={`Ampliar captura: ${scene.label}`}>
                <span className="material-symbols-outlined" aria-hidden="true">zoom_in</span>
              </button>
            </div>
            <div className="tour-detail">
              <div className="tour-story">
                <span>{tour.caption}</span>
                <h2>{tour.title}</h2>
                <p>{tour.description}</p>
              </div>
              <div className="tour-steps" role="group" aria-label={`Pantallas de ${tour.label.toLowerCase()}`}>
                {tour.scenes.map(({ label }, sceneIndex) => (
                  <button key={label} type="button" aria-pressed={sceneIndex === step} onClick={() => onSelect({ active, step: sceneIndex })}>{label}</button>
                ))}
              </div>
            </div>
          </>}
        </div>
      ))}
      <p className="tour-caption">Capturas del producto</p>
      <dialog ref={dialog} className="tour-dialog" aria-labelledby="tour-dialog-title">
        <div className="tour-dialog-bar">
          <h2 id="tour-dialog-title">{scene.label}</h2>
          <form method="dialog"><button type="submit"><span className="material-symbols-outlined" aria-hidden="true">close</span>Cerrar</button></form>
        </div>
        <img src={scene.src} alt={scene.alt} loading="lazy" />
      </dialog>
    </div>
  );
}
