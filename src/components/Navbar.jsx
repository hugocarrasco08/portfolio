import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const ENLACES = [
  { to: '/', texto: 'Inicio', fin: true },
  { to: '/proyectos', texto: 'Proyectos', fin: true },
  { to: '/proyectos/homelab', texto: 'Homelab' },
]

export default function Navbar() {
  const [conScroll, setConScroll] = useState(false)
  // Cada navegación tiene su propia key: el menú del móvil recuerda en cuál se abrió
  // y se cierra solo al cambiar de página (aunque luego se vuelva a la misma URL).
  const { key } = useLocation()
  const [menuAbiertoEn, setMenuAbiertoEn] = useState(null)
  const menuAbierto = menuAbiertoEn === key

  // La barra gana fondo al bajar.
  useEffect(() => {
    const alBajar = () => setConScroll(window.scrollY > 8)
    alBajar()
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  return (
    <header className={`navbar ${conScroll ? 'con-scroll' : ''}`}>
      <div className="navbar-dentro">
        <Link to="/" className="logo">
          <span className="prompt">hugo</span>
          <span className="tenue">@</span>portfolio<span className="tenue">:~$</span>
          <span className="cursor-logo" aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="boton-menu"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbiertoEn(menuAbierto ? null : key)}
        >
          <span />
          <span />
        </button>

        {/* Pulsar cualquier enlace del menú lo cierra (también si es la página actual). */}
        <nav className={menuAbierto ? 'menu abierto' : 'menu'} onClick={(e) => e.target.closest('a') && setMenuAbiertoEn(null)}>
          <ul>
            {ENLACES.map((enlace) => (
              <li key={enlace.to}>
                <NavLink to={enlace.to} end={enlace.fin} className={({ isActive }) => (isActive ? 'enlace activo' : 'enlace')}>
                  {enlace.texto}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/contacto" className="boton boton-pequeno">
                Contactar
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
