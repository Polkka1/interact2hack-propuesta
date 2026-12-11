// Textos de la voz de DESIGN.md §6 y de las specs. Tuteo, frases cortas, verbo primero.
// Los botones dicen la acción exacta: nunca «Aceptar», «OK» ni «Enviar».

export const voz = {
  botones: {
    entrar: 'Entrar',
    crearCuenta: 'Crear cuenta',
    invitado: 'Continuar como invitado',
    seguirInvitado: 'Seguir como invitado',
    reintentar: 'Reintentar',
    cerrarSesion: 'Cerrar sesión',
    volver: 'Volver',
    cargando: 'Cargando…',
  },
  acceso: {
    pestanaEntrar: 'Entrar',
    pestanaCrear: 'Crear cuenta',
    nombre: 'Nombre',
    apellido: 'Apellido',
    correo: 'Correo',
    celular: 'Celular',
    contrasena: 'Contraseña',
    ayudaCelular: '10 dígitos, empieza con 09',
    ayudaContrasena: 'Al menos 8 caracteres',
  },
  campos: {
    nombre: '✕ Escribe tu nombre.',
    apellido: '✕ Escribe tu apellido.',
    correo: '✕ Revisa el correo: falta algo como nombre@correo.com.',
    celular: '✕ El celular debe tener 10 dígitos y empezar con 09. Revísalo y vuelve a intentar.',
    contrasena: '✕ La contraseña necesita al menos 8 caracteres.',
    contrasenaVacia: '✕ Escribe tu contraseña.',
  },
  errores: {
    correoRegistrado: '✕ Ese correo ya tiene una cuenta. Inicia sesión.',
    credenciales: '✕ El correo o la contraseña no coinciden. Revísalos y vuelve a intentar.',
    demasiadosIntentos: '✕ Hubo demasiados intentos. Espera un minuto y vuelve a intentar.',
    sinConexion: '✕ No hay conexión. Conéctate y vuelve a intentar.',
    general: '✕ Algo falló de nuestro lado. Vuelve a intentar en un momento.',
    sinConfiguracion: {
      titulo: '✕ Falta configurar Firebase',
      mensaje: 'Copia .env.example como .env, completa los valores y vuelve a abrir la app.',
    },
  },
  estados: {
    cargando: 'Cargando…',
    sinConexionTitulo: '! Estás sin conexión',
    sinConexionMensaje: 'Conéctate para ver la información al día.',
    /** AvisoConexion (HT.1): datos guardados que se muestran sin internet. */
    sinConexionHoy: '! Sin conexión · datos de las {hora}',
    sinConexionOtroDia: '! Sin conexión · datos del {fecha}, {hora}',
    sinConexionCambios: 'Puede haber cambios que todavía no ves.',
    errorMensaje: 'Algo falló de nuestro lado. Toca reintentar en un momento.',
    datosPrueba: 'Datos de prueba',
  },
  secciones: {
    agenda: 'Agenda',
    retos: 'Retos',
    mapa: 'Mapa',
    aliados: 'Aliados',
    avisos: 'Avisos',
    perfil: 'Perfil',
  },
  agenda: {
    vacioTitulo: 'Sin actividades',
    vacioMensaje: 'Este día todavía no tiene actividades. Revisa otro día arriba.',
    errorTitulo: '✕ No cargó la agenda',
    ahora: '● Ahora',
    termino: '✓ Terminó',
    verDescripcion: 'Toca para ver la descripción',
  },
  retos: {
    apoyo: 'Estos son los retos del hackatón. Se presentan en la apertura y no cambian durante el evento.',
    vacioTitulo: 'Sin retos',
    vacioMensaje: 'Todavía no hay retos publicados. Nooby te avisa aquí cuando estén listos.',
    errorTitulo: '✕ No cargaron los retos',
    noExisteTitulo: '✕ No encontramos este reto',
    noExisteMensaje: 'Puede que el enlace sea viejo. Vuelve a la lista de retos.',
    tituloDetalle: 'Reto',
  },
  mapa: {
    plano: 'Plano del Campus Cumbayá de la USFQ',
    leyenda: 'Lugares',
    ayuda: 'Toca un punto o un lugar de la lista para ubicarlo.',
    /** Debajo del plano, con un lugar seleccionado. */
    seleccion: '● {numero} · {nombre}',
    /** Etiqueta del lector de pantalla para el punto y la fila de la leyenda. */
    lugar: 'Lugar {numero}, {nombre}',
    /** Lo pide la licencia ODbL de OpenStreetMap. */
    credito: 'Plano: © colaboradores de OpenStreetMap',
  },
  espera: {
    aliados: {
      titulo: 'Muy pronto',
      mensaje: 'Pronto vas a conocer a los auspiciantes y a los mentores del evento.',
    },
    avisos: {
      titulo: 'Sin avisos',
      mensaje: 'Todavía no hay avisos. Nooby te cuenta cuando haya novedades.',
    },
  },
  perfil: {
    invitadoTitulo: 'Sin perfil',
    invitadoMensaje: 'Crea tu cuenta para ver tu perfil. Es gratis y toma un minuto.',
    errorTitulo: '✕ No cargó tu perfil',
  },
  accesibilidad: {
    splash: 'Interact2Hack. Cargando',
    abrirPerfil: 'Abrir tu perfil',
    logo: 'Interact2Hack',
  },
} as const;
