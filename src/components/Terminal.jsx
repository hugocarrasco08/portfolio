import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import proyectos from '../data/proyectos.js'
import { CORREO, ENLACES, HABILIDADES } from '../data/perfil.js'

const PROMPT = 'hugo@portfolio:~$'

const AYUDA = [
  ['help', 'muestra esta ayuda'],
  ['whoami', 'quién soy'],
  ['ls [proyectos]', 'lista lo que hay'],
  ['cat sobre-mi.txt', 'un poco más sobre mí'],
  ['skills', 'lo que sé hacer'],
  ['homelab', 'resumen de mi servidor'],
  ['open <proyecto>', 'abre un proyecto'],
  ['contacto', 'ir al formulario de contacto'],
  ['github · linkedin', 'abre mis perfiles'],
  ['clear', 'limpia la pantalla'],
]

const COMANDOS = [
  'help', 'whoami', 'ls', 'cat', 'cd', 'skills', 'homelab', 'open', 'proyectos',
  'contacto', 'github', 'linkedin', 'clear', 'history', 'date', 'echo', 'sudo', 'exit',
]

const FICHEROS = ['sobre-mi.txt', 'contacto.txt']

const SUGERENCIAS = ['help', 'homelab', 'ls proyectos', 'skills']

const linea = (texto, clase = '') => ({ texto, clase })

function salidaHomelab() {
  return [
    linea('srv-homelab', 'acento'),
    linea('───────────────────────────────────────', 'tenue'),
    linea('SO         Ubuntu Server 26.04 LTS'),
    linea('Servicios  Nextcloud · Caddy · Uptime Kuma'),
    linea('Acceso     Tailscale · 0 puertos abiertos'),
    linea('Copias     restic 3-2-1 · restauración probada'),
    linea('Seguridad  ufw · fail2ban · 2FA · Lynis 78'),
    linea('Infra      Ansible · GitHub Actions'),
    linea('Fases      ██████░  6/7'),
    linea(''),
    linea("→ escribe 'open homelab' para ver el proyecto completo", 'tenue'),
  ]
}

export default function Terminal() {
  const navigate = useNavigate()
  const [lineas, setLineas] = useState([
    linea(`${PROMPT} whoami`, 'entrada'),
    linea('Hugo Carrasco · estudiante de 2º de ASIX · Mallorca'),
    linea('Sistemas, redes y seguridad. Me gusta montar cosas y entender por qué fallan.'),
    linea(''),
    linea("Escribe 'help' o pulsa una sugerencia. Tab autocompleta.", 'tenue'),
  ])
  const [entrada, setEntrada] = useState('')
  const [historial, setHistorial] = useState([])
  const [posicion, setPosicion] = useState(-1)
  const cuerpoRef = useRef(null)
  const inputRef = useRef(null)

  // Baja hasta la última línea dentro de la terminal (sin mover la página).
  useEffect(() => {
    const cuerpo = cuerpoRef.current
    if (cuerpo) cuerpo.scrollTop = cuerpo.scrollHeight
  }, [lineas])

  function abrirProyecto(nombre) {
    const slug = (nombre || '').replace(/^proyectos\//, '').replace(/\/$/, '')
    const proyecto = proyectos.find((p) => p.slug === slug)
    if (!proyecto) return [linea(`open: ${nombre || ''}: no existe ese proyecto. Prueba 'ls proyectos'.`, 'error')]
    navigate(proyecto.detalle ? `/proyectos/${proyecto.slug}` : '/proyectos')
    return [linea(`Abriendo ${proyecto.titulo}…`, 'acento')]
  }

  function ejecutar(texto) {
    const [cmd = '', ...args] = texto.trim().split(/\s+/)
    const arg = args.join(' ')

    switch (cmd.toLowerCase()) {
      case '':
        return []
      case 'help':
        return [
          linea('Comandos disponibles:', 'acento'),
          ...AYUDA.map(([c, d]) => linea(`  ${c.padEnd(20)} ${d}`)),
        ]
      case 'whoami':
        return [linea('Hugo Carrasco · estudiante de 2º de ASIX · Mallorca')]
      case 'ls':
        if (arg.startsWith('proyectos')) {
          return proyectos.map((p) =>
            linea(`  ${p.slug.padEnd(18)} ${p.categoria}${p.detalle ? '  ↗' : ''}`, p.detalle ? 'acento' : ''),
          )
        }
        return [linea('proyectos/   homelab/   sobre-mi.txt   contacto.txt')]
      case 'cat':
        if (arg === 'sobre-mi.txt') {
          return [
            linea('Estudio 2º de ASIX en el IES Emili Darder (Palma).'),
            linea('Fuera de clase mantengo un homelab que trato como un servidor de'),
            linea('producción: documentado, con copias probadas y reconstruible con Ansible.'),
            linea('Busco seguir creciendo en sistemas y ciberseguridad.'),
          ]
        }
        if (arg === 'contacto.txt') {
          return [linea(`Correo    ${CORREO}`), linea(`GitHub    ${ENLACES.github}`), linea(`LinkedIn  ${ENLACES.linkedin}`), linea("O escribe 'contacto'.", 'tenue')]
        }
        return [linea(`cat: ${arg || '(nada)'}: no existe el fichero`, 'error')]
      case 'cd':
        if (!arg || arg === '~' || arg === '/') {
          navigate('/')
          return []
        }
        if (arg === 'proyectos' || arg === 'proyectos/') {
          navigate('/proyectos')
          return [linea('Abriendo proyectos…', 'acento')]
        }
        if (arg === 'homelab' || arg === 'homelab/') return abrirProyecto('homelab')
        if (arg.startsWith('proyectos/')) return abrirProyecto(arg)
        return [linea(`cd: ${arg}: no existe el directorio`, 'error')]
      case 'proyectos':
        navigate('/proyectos')
        return [linea('Abriendo proyectos…', 'acento')]
      case 'open':
        return abrirProyecto(arg)
      case 'skills':
        return HABILIDADES.flatMap((h) => [linea(h.grupo, 'acento'), linea(`  ${h.items.join(' · ')}`)])
      case 'homelab':
        return salidaHomelab()
      case 'contacto':
        navigate('/contacto')
        return [linea('Abriendo contacto…', 'acento')]
      case 'github':
      case 'linkedin':
        window.open(ENLACES[cmd.toLowerCase()], '_blank', 'noopener,noreferrer')
        return [linea(`Abriendo ${cmd} en otra pestaña…`, 'acento')]
      case 'history':
        return historial.map((h, i) => linea(`  ${String(i + 1).padStart(3)}  ${h}`))
      case 'date':
        return [linea(new Date().toLocaleString('es-ES'))]
      case 'echo':
        return [linea(arg)]
      case 'sudo':
        if (arg.startsWith('rm')) return [linea('Buen intento. Hay copias 3-2-1 de todo. 😏', 'acento')]
        return [linea('hugo no está en el fichero sudoers. Este incidente será reportado.', 'error')]
      case 'rm':
        return [linea('rm: permiso denegado. Y de todas formas, hay copias de seguridad.', 'error')]
      case 'exit':
        return [linea("No hay salida: estás en mi portafolio. Prueba 'contacto'.", 'tenue')]
      default:
        return [linea(`${cmd}: comando no encontrado. Escribe 'help'.`, 'error')]
    }
  }

  function lanzar(texto) {
    if (texto.trim() === 'clear') {
      setLineas([])
    } else {
      const salida = ejecutar(texto)
      setLineas((ant) => [...ant, linea(`${PROMPT} ${texto}`, 'entrada'), ...salida])
    }
    if (texto.trim()) setHistorial((h) => [...h, texto.trim()])
    setPosicion(-1)
    setEntrada('')
  }

  function autocompletar() {
    const partes = entrada.split(' ')
    if (partes.length === 1) {
      const opciones = COMANDOS.filter((c) => c.startsWith(partes[0]))
      if (opciones.length === 1) setEntrada(`${opciones[0]} `)
      else if (opciones.length > 1) setLineas((ant) => [...ant, linea(opciones.join('   '), 'tenue')])
      return
    }
    const [cmd, parcial = ''] = partes
    const candidatos =
      cmd === 'cat' ? FICHEROS : cmd === 'open' ? proyectos.map((p) => p.slug) : cmd === 'ls' || cmd === 'cd' ? ['proyectos/', 'homelab/'] : []
    const opciones = candidatos.filter((c) => c.startsWith(parcial))
    if (opciones.length === 1) setEntrada(`${cmd} ${opciones[0]}`)
    else if (opciones.length > 1) setLineas((ant) => [...ant, linea(opciones.join('   '), 'tenue')])
  }

  function teclaPulsada(e) {
    if (e.key === 'Enter') {
      lanzar(entrada)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      autocompletar()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historial.length === 0) return
      const nueva = posicion === -1 ? historial.length - 1 : Math.max(0, posicion - 1)
      setPosicion(nueva)
      setEntrada(historial[nueva])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (posicion === -1) return
      const nueva = posicion + 1
      if (nueva >= historial.length) {
        setPosicion(-1)
        setEntrada('')
      } else {
        setPosicion(nueva)
        setEntrada(historial[nueva])
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLineas([])
    }
  }

  return (
    <div className="terminal">
      <div className="terminal-barra">
        <span className="punto rojo" />
        <span className="punto amarillo" />
        <span className="punto verde" />
        <span className="terminal-titulo">hugo@portfolio — bash</span>
      </div>
      <div
        className="terminal-cuerpo"
        ref={cuerpoRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
      >
        {lineas.map((l, i) => (
          <pre key={i} className={`terminal-linea ${l.clase}`}>
            {l.texto || ' '}
          </pre>
        ))}
        <label className="terminal-entrada">
          <span className="terminal-prompt">{PROMPT}</span>
          <input
            ref={inputRef}
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            onKeyDown={teclaPulsada}
            spellCheck="false"
            autoCapitalize="off"
            autoComplete="off"
            aria-label="Escribe un comando"
          />
        </label>
      </div>
      <div className="terminal-sugerencias">
        {SUGERENCIAS.map((s) => (
          <button key={s} type="button" onClick={() => lanzar(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
