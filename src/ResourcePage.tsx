import CookieBanner from './CookieBanner';

import { formativoUrl, type resources } from './resources';

export function ResourcePage({ resource }: { resource: (typeof resources)[number] }) {
  const isFormativo = resource.path === '/formativo/';

  return <>
    <header className="header">
      <nav className="container resource-nav" aria-label="Navegación principal">
        <a className="text-link" href="/">← Nito Socios</a>
        <a className="text-link" href="/#recursos">Recursos y Formativo</a>
      </nav>
    </header>
    <main className={isFormativo ? 'resource-main formativo-resource' : 'resource-main'}>
      <article className="container resource-content">
        {isFormativo && <img className="formativo-mark" src="/isologo-formativo.jpeg" alt="" width="112" height="112" />}
        <h1>{resource.heading}</h1>
        <p className="resource-intro">{resource.intro}</p>
        {resource.sections.map(([title, copy]) => <section key={title}>
          <h2>{title}</h2>
          <p>{copy}</p>
        </section>)}
        {resource.path === '/importar-padron-de-socios/' && <p><a className="text-link" href="/plantilla-padron.csv" download>Descargar ejemplo de padrón en CSV</a></p>}
        <a className="button primary" href={isFormativo ? formativoUrl : 'https://socios.nitoapp.online/login?action=register'}>
          {isFormativo ? 'Visitar Formativo' : 'Probar Nito Socios 30 días gratis'}
        </a>
      </article>
    </main>
    <CookieBanner />
  </>;
}
