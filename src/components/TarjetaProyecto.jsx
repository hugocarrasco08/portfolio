import { Link } from 'react-router'

// «Automatización» → «automatizacion»: el nombre de la clase CSS, sin tildes.
const claseCategoria = (c) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Tarjeta de un proyecto. Si tiene página de detalle, toda la tarjeta es un enlace.
export default function TarjetaProyecto({ proyecto }) {
  const contenido = (
    <>
      <div className="tarjeta-cabecera">
        <span className={`etiqueta etiqueta-${claseCategoria(proyecto.categoria)}`}>{proyecto.categoria}</span>
        {proyecto.detalle && <span className="tarjeta-flecha" aria-hidden="true">↗</span>}
      </div>
      <h3>{proyecto.titulo}</h3>
      <p>{proyecto.descripcion}</p>
      <ul className="tecnologias">
        {proyecto.tecnologias.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  )

  if (proyecto.detalle) {
    return (
      <Link to={`/proyectos/${proyecto.slug}`} className="tarjeta tarjeta-enlace">
        {contenido}
      </Link>
    )
  }
  // Sin página de detalle, los enlaces (demo, código) van sueltos al pie de la tarjeta.
  return (
    <article className="tarjeta">
      {contenido}
      {proyecto.enlaces && (
        <div className="tarjeta-enlaces">
          {proyecto.enlaces.map((e) => (
            <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer">
              {e.texto} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  )
}
