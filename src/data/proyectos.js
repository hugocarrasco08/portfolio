// Proyectos del portafolio.
// Los que tienen `detalle` tienen página propia en /proyectos/:slug;
// el resto se muestran como tarjeta.

const proyectos = [
  {
    slug: 'homelab',
    titulo: 'Homelab: mi propio servidor',
    categoria: 'Sistemas',
    destacado: true,
    periodo: 'Octubre 2026 – ahora',
    descripcion:
      'Infraestructura casera sobre Ubuntu Server: nube privada con Nextcloud, acceso remoto sin abrir puertos, HTTPS con dominio propio, monitorización, copias 3-2-1 con restauración probada y hardening. Reconstruible con Ansible.',
    tecnologias: ['Ubuntu Server', 'Docker', 'Nextcloud', 'Tailscale', 'Caddy', 'restic', 'Ansible', 'GitHub Actions'],
    detalle: {
      subtitulo:
        'Un servidor montado desde cero y tratado como si fuera de producción: cada sesión documentada, cada decisión justificada y cada copia de seguridad restaurada de verdad.',
      cifras: [
        { valor: '6/7', texto: 'fases completadas' },
        { valor: '40', texto: 'sesiones documentadas' },
        { valor: '40', texto: 'decisiones razonadas' },
        { valor: '58 → 78', texto: 'puntuación de Lynis' },
        { valor: '0', texto: 'puertos abiertos en el router' },
      ],
      fases: [
        { nombre: 'Base', estado: 'hecha', texto: 'Ubuntu Server 26.04 LTS en VM, SSH solo con clave ed25519, usuarios, permisos y red con IP fija.' },
        { nombre: 'Servicios', estado: 'hecha', texto: 'Disco de datos con LVM y Nextcloud en Docker Compose (Apache, MariaDB, Redis y cron), con cliente de escritorio sincronizando.' },
        { nombre: 'Acceso remoto', estado: 'hecha', texto: 'WireGuard montado a mano para entenderlo y Tailscale en el día a día, con ACL de denegar por defecto.' },
        { nombre: 'Reverse proxy y HTTPS', estado: 'hecha', texto: 'Caddy con dominio propio y certificado comodín de Let\'s Encrypt por DNS-01, HSTS y la IP real del cliente por PROXY protocol.' },
        { nombre: 'Monitorización y copias', estado: 'hecha', texto: 'Uptime Kuma con avisos, copias 3-2-1 con restic (disco USB semanal y nube) y una restauración completa en una VM nueva.' },
        { nombre: 'Hardening', estado: 'hecha', texto: 'ufw con denegar por defecto, fail2ban, actualizaciones automáticas, Ubuntu Pro, 2FA obligatorio y Lynis de 58 a 78 sin avisos.' },
        { nombre: 'Domótica', estado: 'idea', texto: 'Home Assistant con enchufes de control local en una red IoT aparte, y la casa en 3D con three.js para manejarlos.' },
      ],
      retos: [
        {
          titulo: 'La copia de seguridad que no arrancaba',
          problema:
            'Restaurar un fichero suelto funcionaba, así que las copias parecían buenas. Al restaurar el servidor entero en una VM nueva, Nextcloud no arrancó.',
          solucion:
            'Faltaba un fichero de estado de la imagen (version.php) del que depende el arranque. Lo añadí a la copia y repetí la restauración completa hasta que funcionó.',
          leccion: 'Una copia no está probada hasta que se restaura entera. Sin la prueba, lo habría descubierto en un desastre de verdad.',
        },
        {
          titulo: 'Ansible se quedaba esperando para siempre',
          problema: 'Al pedir permisos de administrador, Ansible se colgaba sin dar ningún error.',
          solucion:
            'Ubuntu 26.04 trae sudo-rs, que cambia el texto con el que pide la contraseña, y Ansible no lo reconocía. Lo diagnostiqué probando por partes y lo resolví usando el sudo clásico solo para Ansible.',
          leccion: 'Cuando algo se cuelga sin error, aislar cada pieza hasta encontrar la que no responde.',
        },
        {
          titulo: 'Un fallo de red que no era de red',
          problema: 'El servidor respondía al ping, pero el puerto 22 no. Parecía un problema de red.',
          solucion:
            'Era fail2ban, que había baneado mi propia IP. El log lo confirmó con la hora exacta, aunque antes tuve que descubrir que grep se saltaba el fichero por tener bytes raros (grep -a).',
          leccion: 'Confirmar la causa en el log, no deducirla de los síntomas.',
        },
        {
          titulo: 'La máquina virtual se colgaba',
          problema: 'La VM se quedaba congelada de vez en cuando, sin un patrón claro.',
          solucion:
            'Con Hyper-V activo, VirtualBox no usa la virtualización del procesador directamente sino a través de Hyper-V. Arrancar Windows sin Hyper-V y mover Ansible a WSL1 lo arregló.',
          leccion: 'Mirar también la capa de debajo: el fallo no siempre está donde se ve.',
        },
      ],
      decisiones: [
        { titulo: 'Tailscale en vez de abrir puertos', texto: 'Acceso desde el móvil y el portátil sin exponer nada a internet, con reglas de denegar por defecto.' },
        { titulo: 'Docker sin el grupo docker', texto: 'Estar en el grupo docker equivale a ser root. Uso sudo y lo dejo registrado.' },
        { titulo: 'Probar la restauración completa', texto: 'Una VM nueva, vacía, y restaurar todo desde las copias. Es la única forma de saber que funcionan.' },
        { titulo: 'Proxmox en el mini PC', texto: 'El siguiente paso: pasar de una VM en el portátil a un servidor físico con Proxmox VE.' },
      ],
      siguiente:
        'En enero el servidor se muda a un mini PC con Proxmox VE. Allí entran Wazuh, Grafana y la fase de domótica, y la mudanza será la prueba final de que todo se puede reconstruir desde el repositorio.',
    },
  },
  {
    slug: 'sistema-citas',
    titulo: 'Sistema de citas para Mímate Estética',
    categoria: 'Sistemas',
    tambienEn: ['Web'],
    destacado: true,
    periodo: 'Noviembre 2026 – ahora',
    estado: 'A punto de salir a producción',
    autoria: 'Diseñado y dirigido por mí · desarrollado con agentes de IA',
    descripcion:
      'Agenda, solicitudes de cita y recordatorios para un centro de estética real que lleva una sola persona. Sustituye a la libreta y al WhatsApp a mano: la dueña ve su día en el móvil, las clientas piden cita desde la web y los mensajes salen preparados. Con copias cifradas, despliegue con Ansible y un entorno de pruebas aparte.',
    tecnologias: ['TypeScript', 'Fastify', 'Next.js', 'PostgreSQL', 'Zod', 'Docker', 'Caddy', 'restic', 'Ansible', 'GitHub Actions'],
    detalle: {
      subtitulo:
        'Un producto completo para un negocio de verdad: lo diseñé y lo especifiqué fase a fase, lo desarrollé con agentes de IA trabajando de noche sobre esas especificaciones, y de día revisaba, probaba y corregía. Cada decisión está escrita con la alternativa que descarté.',
      cifras: [
        { valor: '60', texto: 'hitos completados' },
        { valor: '640', texto: 'tests automáticos' },
        { valor: '192', texto: 'comprobaciones en navegador' },
        { valor: '~40.000', texto: 'líneas de TypeScript' },
        { valor: '0', texto: 'datos reales en el repositorio' },
      ],
      capturas: [
        { src: '/proyectos/citas/panel-hoy.webp', alt: 'Pantalla «Hoy» del panel en escritorio, con las citas del día, lo previsto y las solicitudes nuevas', ancho: 1280, alto: 900, pie: 'El día de la dueña en el escritorio' },
        { src: '/proyectos/citas/movil-hoy.webp', alt: 'Pantalla «Hoy» en el móvil con la siguiente cita y botones de WhatsApp y llamar', ancho: 520, alto: 1027, pie: 'Hoy, en el móvil' },
        { src: '/proyectos/citas/movil-solicitudes.webp', alt: 'Pantalla de solicitudes de cita llegadas desde la web, con los huecos libres de ese día', ancho: 520, alto: 1027, pie: 'Solicitudes desde la web' },
        { src: '/proyectos/citas/movil-reservar.webp', alt: 'Página pública para pedir cita, con el catálogo de tratamientos por categorías', ancho: 520, alto: 1027, pie: 'Lo que ve la clienta' },
      ],
      notaCapturas: 'Capturas del modo de demostración: todas las clientas y teléfonos son ficticios.',
      fases: [
        { nombre: 'Núcleo', estado: 'hecha', texto: 'API con Fastify y Zod, Postgres, motor de huecos con cobertura del 100 % (incluido el cambio de hora), panel PWA pensado para el móvil y recordatorios con un toque.' },
        { nombre: 'Solicitudes y privacidad', estado: 'hecha', texto: 'Las clientas piden cita desde la web y la dueña acepta o propone otra hora. Citas pegadas para no dejar huecos muertos, cuentas reales, borrado de datos y textos legales.' },
        { nombre: 'El negocio real', estado: 'hecha', texto: 'Catálogo real de 68 servicios, precio en cada cita, historial de cada clienta, envío de la ubicación, confirmaciones del día antes y consentimientos firmados y cifrados para láser y HIFU.' },
        { nombre: 'Bonos, ofertas y rediseño', estado: 'hecha', texto: 'Bonos de sesiones, ofertas y campañas con baja, formularios previos por clienta y una interfaz rehecha con la identidad de la marca.' },
        { nombre: 'Puesta en producción', estado: 'hecha', texto: 'Imagen Docker, Caddy con HTTPS, copias 3-2-1 con restic y restauración probada, Ansible con prueba de humo y vuelta atrás, alertas, CI con Trivy y gitleaks y un entorno de pruebas aislado.' },
        { nombre: 'VPS y uso real', estado: 'idea', texto: 'Elegir un VPS en la UE, publicar en citas.mimateestetica.com y unas semanas de uso real antes de encender el envío automático por WhatsApp.' },
      ],
      retos: [
        {
          titulo: 'La API llevaba días sin arrancar',
          problema:
            'Todos los tests estaban en verde, pero al montar el recorrido completo en el navegador la API no llegaba a arrancar.',
          solucion:
            'El cierre del planificador de mensajes se registraba después de arrancar el servidor, y Fastify lo rechazaba. Los tests no lo veían porque montan la aplicación sin el fichero de arranque. Lo arreglé y ahora lo cubre la prueba de navegador.',
          leccion: 'Los tests unitarios no prueban que el programa arranque. Hace falta al menos una prueba de extremo a extremo.',
        },
        {
          titulo: 'El entorno de pruebas tenía WhatsApp encendido',
          problema:
            'Al probar el entorno de pruebas con Docker de verdad, arrancaba con el envío de WhatsApp activo, justo lo que nunca debía pasar.',
          solucion:
            'La variable que lo identifica como entorno de pruebas no llegaba al contenedor. Se la pasé y añadí una guarda: con esa variable, la API se niega a arrancar si WhatsApp está encendido.',
          leccion: 'Lo que solo se ha validado por escrito hay que probarlo montado. Y lo peligroso, mejor que lo impida el código.',
        },
        {
          titulo: 'Un CVE crítico que no era mío',
          problema: 'El escaneo de Trivy en la CI empezó a fallar por una vulnerabilidad crítica en cross-spawn.',
          solucion:
            'No venía de mis dependencias, sino del npm que trae la imagen oficial de Node. Actualicé npm dentro de la imagen y comprobé que todo seguía construyendo y funcionando.',
          leccion: 'La imagen base también es código que despliegas. Hay que escanearla.',
        },
        {
          titulo: 'Las copias fallaban solo en la CI',
          problema: 'Los tests de restauración pasaban en local y fallaban en GitHub Actions.',
          solucion:
            'El runner trae pg_dump 17, que escribe una opción que Postgres 15 no entiende. Instalé en la CI el cliente de la misma versión que la base.',
          leccion: 'Las herramientas de copia tienen que ser de la misma versión que la base que copian.',
        },
      ],
      decisiones: [
        { titulo: 'La demo no puede contactar con nadie', texto: 'El negocio de demostración solo enseña la vista previa de los mensajes, y en producción la API no arranca si la cuenta demo sigue activa.' },
        { titulo: 'Solapes imposibles en la propia base', texto: 'Una restricción de exclusión en Postgres impide dos citas solapadas para la misma persona o el mismo aparato, aunque falle la lógica de la aplicación.' },
        { titulo: 'Consentimientos cifrados', texto: 'Las respuestas se guardan con AES-256-GCM. La clave vive aparte de las copias y de su contraseña: si se pierde una, la otra no basta.' },
        { titulo: 'Nada se despliega solo', texto: 'La CI solo comprueba. Cada versión pasa primero por el entorno de pruebas y luego se despliega la misma a producción, con vuelta atrás si la prueba de humo falla.' },
      ],
      siguiente:
        'Falta elegir el VPS en la UE y publicarlo en citas.mimateestetica.com. Después, unas semanas de uso real, y solo entonces el envío automático por WhatsApp y un asistente de IA para la dueña.',
      notaRepo: 'El repositorio es privado porque es el sistema de un negocio real: enseño el código y la documentación bajo petición.',
    },
  },
  {
    slug: 'atlas-ai',
    titulo: 'ATLAS AI · el vigilante del homelab',
    categoria: 'Sistemas',
    tambienEn: ['Automatización'],
    periodo: 'Diciembre 2026 – ahora',
    estado: 'En pruebas sobre el homelab',
    autoria: 'Dirigido y validado por mí · construido con Codex y revisado con Claude',
    descripcion:
      'Plataforma privada que vigila mi homelab: detecta averías con reglas fijas, una IA local las explica en palabras sencillas y solo aplica arreglos de una lista cerrada, primero con mi permiso. La IA nunca tiene terminal ni escribe comandos, y nada sale del equipo.',
    tecnologias: ['Python', 'FastAPI', 'SQLite FTS5', 'Ollama', 'SSH', 'Telegram', 'Pytest', 'GitHub Actions'],
    detalle: {
      subtitulo:
        'La pregunta era hasta dónde se puede dejar a una IA cuidar un servidor sin perder el control. La respuesta fue separar los papeles: las reglas deciden, la IA explica, un programa aparte ejecuta y yo apruebo. Cada paso está escrito como una decisión que valido antes de seguir.',
      cifras: [
        { valor: '55', texto: 'decisiones registradas' },
        { valor: '183', texto: 'pruebas en Python' },
        { valor: '4', texto: 'pasos hasta arreglar solo' },
        { valor: '30', texto: 'traspasos entre dos IA' },
        { valor: '0', texto: 'comandos escritos por la IA' },
      ],
      fases: [
        { nombre: 'Base y CI', estado: 'hecha', texto: 'Entorno reproducible con uv, Ruff, Pyright y pruebas en GitHub Actions, más un modelo de amenazas antes de escribir la primera línea.' },
        { nombre: 'API segura', estado: 'hecha', texto: 'API propia con FastAPI, inicio de sesión con límite de intentos, SQLite y un laboratorio HTTPS local.' },
        { nombre: 'Chat con IA local', estado: 'hecha', texto: 'Chat con historial que se puede exportar y borrar, sobre un modelo que corre en el portátil con Ollama. Claude queda como alternativa de pago, apagada.' },
        { nombre: 'Ver', estado: 'hecha', texto: 'Lee el estado real del homelab (contenedores, discos, memoria y copias) y detecta ausencias, copias fallidas y datos caducados.' },
        { nombre: 'Explicar', estado: 'hecha', texto: 'Las reglas ordenan por dónde empezar y la IA local lo cuenta con palabras sencillas. Las respuestas que parecen comandos se descartan.' },
        { nombre: 'Arreglar con permiso', estado: 'hecha', texto: 'Tres arreglos posibles (arrancar un contenedor, repetir una copia y activar la copia programada), cada uno aprobado con contraseña y con caducidad de 5 minutos.' },
        { nombre: 'Arreglar solo', estado: 'idea', texto: 'Construido y probado con averías simuladas: avisa por Telegram, espera 30 minutos por si lo cancelo y lo intenta una sola vez. Se activará en el mini PC.' },
      ],
      retos: [
        {
          titulo: 'La IA arrancaba lo que no debía',
          problema:
            'En el primer examen la IA elegía por dónde empezar y acertó 5 de 6. Falló justo en el caso más peligroso: con un disco ausente y un servicio parado, propuso arrancar el servicio, que habría escrito fuera de su disco.',
          solucion:
            'Quité esa decisión a la IA. Ahora unas reglas fijas ordenan las averías (datos, disco, Docker, memoria y gravedad) y la IA solo explica el orden ya decidido. En el segundo examen dio 6 respuestas válidas de 6.',
          leccion: 'Lo que puede romper algo lo decide código que se puede probar, no un modelo.',
        },
        {
          titulo: 'Pagar por cada pregunta',
          problema: 'La primera versión usaba la API de Claude: cada pregunta costaba dinero y salía del equipo.',
          solucion:
            'Pasé a una IA local con Ollama. Medí dos modelos en mi portátil, sin gráfica dedicada: uno de 7B a 3,4 tokens por segundo y uno de 3B a 12,7. Me quedé con el pequeño y dejé Claude como alternativa apagada.',
          leccion: 'Medir en el hardware que tengo antes de elegir, no fiarme de las comparativas.',
        },
        {
          titulo: 'Un modelo pequeño se inventa cosas',
          problema: 'En una prueba sobre DHCP, el modelo local se inventó un ping de confirmación que nadie había hecho.',
          solucion:
            'Los pasos con comandos están escritos a mano y nunca se envían al modelo. La pantalla avisa de que la explicación puede equivocarse, y una respuesta que contenga algo parecido a un comando se descarta.',
          leccion: 'Diseñar contando con que la IA se equivocará, no esperando que no lo haga.',
        },
        {
          titulo: 'Leer el servidor sin darle las llaves',
          problema: 'ATLAS tenía que ver el estado del homelab sin acceso de administrador, sin el socket de Docker y sin mi clave personal.',
          solucion:
            'El servidor escribe su estado en un fichero y ATLAS lo recoge por SSH con una clave propia limitada a una sola orden: leer ese fichero. Los arreglos usan otra clave distinta, y el homelab vuelve a comprobar las condiciones por su cuenta.',
          leccion: 'Cada pieza con el mínimo permiso que necesita, y la otra parte comprobando también.',
        },
      ],
      decisiones: [
        { titulo: 'La IA nunca tiene terminal', texto: 'Ni escribe ni ejecuta comandos. Borrar datos, tocar el cortafuegos, SSH, contraseñas o restaurar copias pasa siempre por mí.' },
        { titulo: 'Si no puede avisar, no actúa', texto: 'Para arreglar solo necesita datos recientes y poder avisarme. Si Telegram falla o no sabe si he cancelado, se queda quieto.' },
        { titulo: 'A Telegram, lo mínimo', texto: 'Solo el nombre y el estado de lo que falla: ni direcciones, ni registros, ni contraseñas.' },
        { titulo: 'Dos IA que se revisan', texto: 'Codex construye y Claude revisa cada sesión por escrito. Yo hago de mensajero y decido qué se aprueba.' },
      ],
      siguiente:
        'Cuando llegue el mini PC, ATLAS vivirá junto al homelab y se activará el paso 4. Después toca medir allí la IA, ensayar la recuperación y preparar una demostración con datos sintéticos.',
      notaRepo: 'El repositorio es privado porque describe mi infraestructura: enseño el código y las decisiones bajo petición.',
    },
  },
  {
    slug: 'trading-lab',
    titulo: 'Bots de trading y laboratorio de backtesting',
    categoria: 'Automatización',
    descripcion:
      'Dos bots con estrategias opuestas operando 24/7 en Binance Testnet (nunca con dinero real), un laboratorio que los prueba sobre histórico real importando su código, no una copia, y un panel web para lanzar estudios y seguir estrategias hacia delante. El motor no tiene ni una dependencia de npm. Los datos dicen que las estrategias de señales pierden dinero, y el proyecto lo cuenta.',
    tecnologias: ['Node.js', 'Next.js', 'Supabase', 'Vercel', 'API de Binance', 'PowerShell'],
  },
  {
    slug: 'canal-youtube',
    titulo: 'Canal de YouTube semiautomatizado',
    categoria: 'Automatización',
    descripcion:
      'Pipeline para producir mini-documentales sobre fraudes financieros: montaje determinista con ffmpeg a partir de la voz y las imágenes, y subida por la API de YouTube con OAuth, siempre como no listado. Tiene tres paradas humanas obligatorias por diseño, porque YouTube castiga el contenido en masa sin criterio.',
    tecnologias: ['Python', 'uv', 'ffmpeg', 'YouTube Data API', 'OAuth 2.0'],
  },
  {
    slug: 'panel-personal',
    titulo: 'Panel personal',
    categoria: 'Web',
    descripcion:
      'App web instalable con mi agenda de Google Calendar (incluidos los eventos repetidos), tareas, recordatorios, temporizador de foco y registro del gimnasio, más un «Life OS» con hábitos, diario, revisión semanal y metas. Paleta de comandos con Ctrl+K, deshacer al borrar y modo sin conexión. Se sincroniza entre dispositivos con un backend serverless y un único almacén privado, con acceso por código comprobado en tiempo constante.',
    tecnologias: ['JavaScript', 'Vite', 'PWA', 'Vercel Functions', 'Vercel Blob', 'iCal', 'Vitest'],
  },
  {
    slug: 'motometeo',
    titulo: 'MotoMeteo · ¿cojo la moto?',
    categoria: 'Web',
    descripcion:
      'App instalable en el iPhone que da un veredicto para la ida y la vuelta en moto: lluvia, rachas, frío, niebla y avisos oficiales de AEMET, comparando cuatro modelos meteorológicos. Busca una hora mejor, dice qué ponerse y lleva un diario que propone ajustar los umbrales, sin cambiarlos nunca sin permiso. Avisos push con GitHub Actions, sin base de datos y a coste cero.',
    tecnologias: ['JavaScript', 'PWA', 'Service Worker', 'Web Push', 'Open-Meteo', 'GitHub Actions', 'Docker'],
  },
  {
    slug: 'planetario',
    titulo: 'Planetario interactivo',
    categoria: 'Web',
    descripcion:
      'El cielo real de tu ciudad en el navegador, en español e inglés: una visita guiada por la noche, «¿merece la pena salir?», calendario de eventos, pasos de la Estación Espacial, el móvil como puntero, un sistema solar en 3D, mitos de 39 constelaciones y un juego para dibujarlas.',
    tecnologias: ['JavaScript', 'D3', 'Three.js', 'Astronomy Engine', 'GitHub Pages'],
    enlaces: [
      { texto: 'Abrir', url: 'https://hugocarrasco08.github.io/planetario/' },
      { texto: 'Código', url: 'https://github.com/hugocarrasco08/planetario' },
    ],
  },
  {
    slug: 'hugoverso',
    titulo: 'HUGOVERSO',
    categoria: 'Web',
    descripcion:
      'Una ciudad en 3D donde cada proyecto es una casa que crece con sus commits. Tiene misiones con experiencia y niveles, paseo en primera persona por doce interiores y monitores 3D que muestran paneles reales. Es una app de escritorio con Electron que vive en la bandeja, y tiene un modo portfolio que oculta los datos personales.',
    tecnologias: ['Three.js', 'Vite', 'Electron', 'Playwright'],
  },
  {
    slug: 'hyperliquid',
    titulo: '¿Sirve copiar a los líderes de Hyperliquid?',
    categoria: 'Automatización',
    descripcion:
      'Experimento con datos on-chain: congelé la tabla de líderes de un exchange descentralizado y medí a los mismos traders un mes después contra un grupo al azar. Los primeros por ROI quedaron en −0,31 % de mediana frente al +4,01 % del azar, y 11 de 50 perdieron más de la mitad de la cuenta.',
    tecnologias: ['Node.js', 'API de Hyperliquid', 'Estadística'],
  },
  {
    slug: 'decidapp',
    titulo: 'DecidApp',
    categoria: 'Web',
    descripcion:
      'Aplicación para decidir en grupo sin discutir: salas con código, cinco métodos de votación (mayoría, aprobación, Borda, veto y ruleta), votos secretos, resultados en tiempo real y segunda vuelta automática si hay empate.',
    tecnologias: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Socket.io'],
  },
  {
    slug: 'tienda-shopify',
    titulo: 'Tienda online con Shopify',
    categoria: 'Web',
    descripcion:
      'Montaje de una tienda casi entera por código: unos 80 scripts contra la API GraphQL de Shopify para productos, variantes, páginas, políticas, menús y envíos, y secciones Liquid propias para el tema. Proyecto aparcado antes del lanzamiento.',
    tecnologias: ['Shopify', 'GraphQL', 'Liquid', 'Node.js'],
  },
  {
    slug: 'minijuegos',
    titulo: 'Minijuegos en el navegador',
    categoria: 'Web',
    descripcion:
      '4 en raya, tres en raya con modo contra el ordenador y una ruleta de premios que recuerda sus opciones en el navegador. JavaScript sin librerías.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    slug: 'web-mimate',
    titulo: 'Web Mímate Estética',
    categoria: 'Web',
    descripcion: 'Diseño y publicación de la web de un negocio real de estética, con dominio propio.',
    tecnologias: ['HTML', 'CSS', 'Hosting'],
  },
  {
    slug: 'restic-backrest',
    titulo: 'Copias de seguridad con Restic y Backrest',
    categoria: 'Seguridad',
    descripcion:
      'Servidor de copias centralizado en Docker con planes programados, retención y restauración de ficheros borrados.',
    tecnologias: ['Restic', 'Docker', 'cron'],
  },
  {
    slug: 'ldap-netbalear',
    titulo: 'Directorio LDAP NetBalear',
    categoria: 'Redes',
    descripcion:
      'Árbol OpenLDAP con grupos de profesores y alumnos, autenticación de Apache contra LDAP y phpLDAPadmin por HTTPS.',
    tecnologias: ['OpenLDAP', 'Apache', 'HTTPS'],
  },
  {
    slug: 'docker-macvlan',
    titulo: 'Red macvlan en Docker',
    categoria: 'Redes',
    descripcion: 'Contenedores nginx, Apache y Ubuntu con IP propia dentro de la LAN usando una red macvlan.',
    tecnologias: ['Docker', 'nginx', 'Apache'],
  },
  {
    slug: 'raid-mdadm',
    titulo: 'RAID 1 y RAID 6 con mdadm',
    categoria: 'Seguridad',
    descripcion: 'Creación de arrays RAID por software, simulación de fallo de disco y reconstrucción sin perder datos.',
    tecnologias: ['Linux', 'mdadm', 'fdisk'],
  },
  {
    slug: 'windows-remoto',
    titulo: 'Administración remota Windows',
    categoria: 'Sistemas',
    descripcion: 'Dominio con Windows Server y cliente unido, gestionado en remoto con RDP y PowerShell.',
    tecnologias: ['Windows Server', 'Active Directory', 'PowerShell'],
  },
  {
    slug: 'gitlab-local',
    titulo: 'Servidor GitLab local',
    categoria: 'Sistemas',
    descripcion: 'Instalación de GitLab en una máquina virtual Ubuntu, con usuarios, proyectos y acceso desde la red local.',
    tecnologias: ['Ubuntu', 'GitLab', 'VirtualBox'],
  },
]

export const CATEGORIAS = ['Todos', 'Sistemas', 'Redes', 'Seguridad', 'Web', 'Automatización']

export function buscarProyecto(slug) {
  return proyectos.find((p) => p.slug === slug)
}

export default proyectos
