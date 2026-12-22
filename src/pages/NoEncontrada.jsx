import { Link, useLocation } from 'react-router'
import useTitulo from '../hooks/useTitulo.js'

export default function NoEncontrada() {
  useTitulo('Página no encontrada')
  const { pathname } = useLocation()

  return (
    <section className="seccion primera no-encontrada">
      <pre className="codigo-404">
        <span className="tenue">hugo@portfolio:~$</span> cd {pathname}
        {'\n'}
        <span className="error">bash: cd: {pathname}: No existe el fichero o el directorio</span>
      </pre>
      <h1>404</h1>
      <p className="subtitulo">Esta página no existe, o se movió en la última reorganización.</p>
      <div className="botones">
        <Link to="/" className="boton">
          cd ~
        </Link>
        <Link to="/proyectos" className="boton secundario">
          Ver proyectos
        </Link>
      </div>
    </section>
  )
}
