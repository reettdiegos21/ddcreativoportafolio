/**
 * Contenido profesional de Diego Díaz.
 * Fuente única: CV en PDF (public/cv-diego-diaz.pdf). Edita aquí para actualizar el sitio.
 * Regla: no añadir información que no esté respaldada por el CV.
 */

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const shape = (name: string) => asset(`3d/${name}.png`)

export const profile = {
  name: 'Diego Díaz',
  firstName: 'Diego',
  initials: 'DD',
  title: 'Lic. en Diseño Estratégico y Dirección Creativa',
  role: 'Diseñador Gráfico',
  location: 'Monterrey, Nuevo León',
  email: 'ddcreativo96@outlook.com',
  behance: 'https://www.behance.net/diegodiaz79',
  behanceLabel: 'behance.net/diegodiaz79',
  cvUrl: asset('cv-diego-diaz.pdf'),
  photo: asset('img/diego-cutout.png'),
  logo: asset('img/logo-dd.png'),
  summary:
    'Diseñador gráfico con experiencia en retail operativo y corporativo, especializado en ejecución visual, liderazgo de área y correcta implementación de lineamientos de visual merchandising. Experiencia en diseño gráfico, campañas digitales y desarrollo de materiales visuales orientados a impacto comercial y coherencia de marca.',
}

/** Especialidades mostradas en la rotación vertical del hero. */
export const heroSpecialties = [
  'Diseño de Branding',
  'Diseño gráfico digital',
  'Maquetación de landing pages',
  'Merchandising Visual',
  'Campañas publicitarias',
  'Content Creator',
  'Liderazgo de proyectos',
]

export const aboutCards = [
  {
    eyebrow: 'Quién soy',
    title: 'Diseño con estrategia y coherencia de marca.',
    body: 'Soy Diego Díaz, Lic. en Diseño Estratégico y Dirección Creativa. Diseñador gráfico con experiencia en retail operativo y corporativo, especializado en ejecución visual, liderazgo de área y en la correcta implementación de lineamientos de visual merchandising.',
  },
  {
    eyebrow: 'Mi trayectoria',
    title: 'Del piso de venta a las campañas digitales.',
    body: 'Desde enero de 2025 soy Diseñador Gráfico en la Universidad CNCI, donde diseño landing pages para campañas educativas y produzco materiales de comunicación institucional. De 2016 a 2024 fui Líder de Área y Ejecución Visual en Coppel, responsable del impacto visual del producto en temporadas como Buen Fin, Hot Sale y Navidad.',
  },
  {
    eyebrow: 'Mis conocimientos',
    title: 'Herramientas, formación y aprendizaje continuo.',
    body: 'Trabajo con Photoshop, Illustrator, InDesign, After Effects, Media Encoder, Figma, XD, WordPress y CapCut. Me formé en la Universidad Metropolitana de Monterrey y complemento mi preparación con certificados de Platzi en Figma, UX/UI, sistemas de diseño y edición de video, además de un nivel de inglés B2.',
  },
]

export type ToolId = 'ps' | 'ai' | 'ae' | 'me' | 'id' | 'wp' | 'figma' | 'xd' | 'capcut'

export type Tool = { id: ToolId; name: string; description: string }

/** Conocimientos listados en el CV (sin niveles de dominio). */
export const tools: Tool[] = [
  { id: 'ps', name: 'Photoshop', description: 'Edición, retoque y composición de imágenes para piezas gráficas y campañas digitales.' },
  { id: 'ai', name: 'Illustrator', description: 'Ilustración vectorial, elementos de identidad y piezas de branding.' },
  { id: 'id', name: 'InDesign', description: 'Maquetación editorial y diseño de materiales impresos y digitales.' },
  { id: 'ae', name: 'After Effects', description: 'Animación y motion graphics para contenidos de campaña.' },
  { id: 'me', name: 'Media Encoder', description: 'Exportación y codificación de video para distintos formatos y plataformas.' },
  { id: 'figma', name: 'Figma', description: 'Diseño de interfaces, prototipos y sistemas de diseño.' },
  { id: 'xd', name: 'XD', description: 'Wireframes y prototipado de interfaces digitales.' },
  { id: 'wp', name: 'WordPress', description: 'Construcción y maquetación de landing pages y sitios web.' },
  { id: 'capcut', name: 'CapCut', description: 'Edición de video para redes sociales y creación de contenido.' },
]

export const technicalSkills = [
  'Diseño de Branding',
  'Renovación de estilo gráfico',
  'Diseño gráfico digital',
  'Maquetación de landing pages',
  'UX/UI Básico',
  'Diseño orientado a campañas publicitarias',
  'Merchandising Visual',
  'Content Creator',
]

export const softSkills = ['Liderazgo de proyectos', 'Trabajo en equipo', 'Atención al cliente', 'Adaptabilidad al cambio']

export const experience = [
  {
    role: 'Diseñador Gráfico',
    company: 'Universidad CNCI',
    period: 'Enero 2025 – Actualidad',
    summary:
      'Diseño visual para la comunicación digital e institucional de la universidad, en colaboración con el área de marketing.',
    points: [
      'Diseño y desarrollo de landing pages para campañas educativas digitales.',
      'Producción y adaptación de materiales gráficos para campañas de comunicación institucional.',
      'Colaboración con el área de marketing para asegurar coherencia visual y cumplimiento de lineamientos.',
    ],
    shape: 'sphere-orange',
  },
  {
    role: 'Líder de Área y Ejecución Visual',
    company: 'Coppel · Retail Operativo',
    period: 'Agosto 2016 – Diciembre 2024',
    summary:
      'Liderazgo de área enfocado en la exhibición del producto y en la aplicación de estándares de marca en piso de venta.',
    points: [
      'Responsable del correcto acomodo, exhibición e impacto visual del producto en piso de venta.',
      'Ejecución de guías de visual merchandising por departamento, asegurando alineación con estándares de marca.',
      'Participación activa en temporadas comerciales de alto impacto: Buen Fin, Hot Sale y Navidad.',
    ],
    shape: 'cube-black',
  },
]

export const education = [
  { school: 'Universidad Metropolitana de Monterrey', period: '2021 – 2024' },
  { school: 'ALL CAN ENGLISH LA FÉ', period: '2018 – 2020' },
  { school: 'Preparatoria N.22 UANL', period: '2013 – 2015' },
]

export const certificates = [
  { name: 'Curso de Figma', area: 'Diseño de interfaces', shape: 'star-orange' },
  { name: 'UX para E-Commerce', area: 'Experiencia de usuario', shape: 'sphere-black' },
  { name: 'Fundamentos de diseño de Interfaces UX/UI', area: 'UX/UI', shape: 'pyramid-orange' },
  { name: 'Sistemas de diseño con Figma', area: 'Sistemas de diseño', shape: 'cube-white' },
  { name: 'Figma: Técnicas avanzadas de diseño', area: 'Diseño de interfaces', shape: 'torus-orange' },
  { name: 'Edición de video en CAPCUT', area: 'Video', shape: 'gem-black' },
]

export const languages = [{ name: 'Inglés', level: 'B2' }]

export const interests = [
  'Fotografía',
  'Dibujo',
  'Técnicas de arte plástico',
  'Moda y editoriales',
  'Música',
  'Ver tutoriales y capacitarme',
  'Caminar',
]

/**
 * Proyectos de la sección "Proyectos" y sus páginas en #/proyectos/<slug>.
 * Regla: solo información confirmada. Lo que falta se deja en `undefined`
 * y la interfaz lo muestra como marcador "Pendiente".
 *
 * - `album`: página básica (encabezado + álbum). El álbum se añadirá después.
 * - `case`:  caso de estudio completo (contexto, solución, tecnologías y galería).
 */
export type Project = {
  slug: string
  layout: 'album' | 'case'
  title: string
  /** Descripción breve para la tarjeta y el encabezado. */
  summary: string
  category?: string
  period?: string
  /** Portada real. Mientras no exista, se muestra una portada de marcador. */
  cover?: { src: string; alt: string }
  context?: string
  solution?: string
  features?: string[]
  /** Herramientas del CV (ver `tools`). */
  tools?: ToolId[]
  /** Imágenes de la galería, en orden. Vacía: la página muestra marcadores. */
  gallery?: GalleryImage[]
  strip?: (GalleryImage & { animated: boolean })[]
  /** Cuántos marcadores mostrar mientras la galería esté vacía. */
  galleryPlaceholders?: number
  /** Proyecto original publicado fuera del sitio (p. ej. Behance). */
  external?: { label: string; url: string; title: string }
  /** Páginas del álbum (layout `album`), en orden. */
  album?: AlbumImage[]
}

/**
 * Imagen de galería: `base` es la ruta sin sufijo; existen `<base>-thumb.webp`
 * (miniatura, 800 px de ancho) y `<base>-full.webp` (grande, 2000 px de ancho).
 * `width`/`height` son las medidas de la versión grande (evitan saltos de diseño).
 */
export type GalleryImage = { base: string; alt: string; width: number; height: number }

/**
 * Página de un álbum: `base` es la ruta sin sufijo; existen las variantes
 * `<base>-960.webp`, `<base>-1440.webp` y `<base>-1920.webp` (16:9).
 * Originales sin modificar en /assets-src/portafolio-cnci.
 */
export type AlbumImage = { base: string; alt: string }

const cnciPage = (n: number, alt: string): AlbumImage => ({ base: asset(`img/proyectos/cnci/${String(n).padStart(2, '0')}`), alt })

/** Portafolio de diseño institucional para Universidad CNCI (37 páginas, 1 → 37). */
const cnciAlbum: AlbumImage[] = [
  cnciPage(1, 'Portada del portafolio: título "Portafolio" sobre una tarjeta azul con el logotipo de Universidad CNCI y el subtítulo "Diseño institucional".'),
  cnciPage(2, 'Página azul sin texto.'),
  cnciPage(3, 'Logotipo DD dentro de un anillo blanco, con el texto "DD Creativo", sobre fondo azul.'),
  cnciPage(4, 'Presentación "Diseño institucional – Universidad CNCI": "Un diseño hecho para comunicar", con una introducción al catálogo.'),
  cnciPage(5, 'Índice con ocho secciones: Corporativo y de marca, Gráficos promocionales, Publicitarios (Ads), Contenido comercial, Editoriales, Ambientales, Contenido digital y Anexos, junto a un teléfono que muestra una publicación.'),
  cnciPage(6, 'Portadilla de la sección "Corporativo y de marca": diseños que definen la esencia visual de la institución.'),
  cnciPage(7, 'Rediseño del logo de "Comunidad de Graduados": comparación entre la versión anterior y la nueva.'),
  cnciPage(8, 'Aplicaciones del logo rediseñado de Comunidad de Graduados en piezas digitales y artículos promocionales.'),
  cnciPage(9, 'Presentaciones corporativas: diapositivas de presentación de servicios mostradas en un monitor y en miniaturas.'),
  cnciPage(10, 'Identidad visual – Rediseño: secuencia de piezas gráficas que evoluciona hacia un nuevo estilo con fotografías de estudiantes.'),
  cnciPage(11, 'Retoque y montaje de fotografía institucional: tres etapas del retrato de un colaborador con uniforme de CNCI, de la toma original al montaje final.'),
  cnciPage(12, 'Formatos institucionales: dos diseños de constancia de participación.'),
  cnciPage(13, 'Portadilla de la sección "Gráficos promocionales": contenido para informar, inspirar y fortalecer la identidad institucional.'),
  cnciPage(14, 'Gráficos promocionales para Open House, concientización sobre el cáncer de mama y webinars.'),
  cnciPage(15, 'Gráficos promocionales de vacantes, cumpleaños, ofertas educativas y convenios con empresas.'),
  cnciPage(16, 'Carruseles informativos y piezas para eventos especiales, como San Valentín y Sport Fest.'),
  cnciPage(17, 'Portadilla de la sección "Publicitarios (Ads)": gráficos creados para activar una respuesta directa.'),
  cnciPage(18, 'Anuncios para las campañas Hot Sale y Buen Fin, con piezas de "Beca Flash" y promociones de descuento.'),
  cnciPage(19, 'Promociones en colegiaturas: anuncio "Dale la vuelta" adaptado a formatos horizontal, de tableta y de móvil.'),
  cnciPage(20, 'Anuncios de últimos lugares y últimos días de inscripciones.'),
  cnciPage(21, 'Campañas automatizadas por WhatsApp: serie de anuncios horizontales.'),
  cnciPage(22, 'Campañas automatizadas por WhatsApp: serie de anuncios verticales con precios y beneficios.'),
  cnciPage(23, 'Portadilla de la sección "Contenido comercial": diseños para productos físicos y piezas de venta.'),
  cnciPage(24, 'Contenido comercial: playeras, materiales imprimibles y artículos promocionales, como una bandera publicitaria.'),
  cnciPage(25, 'Portadilla de la sección "Editoriales": material informativo y didáctico.'),
  cnciPage(26, 'Editoriales: infografías, guías y reportes formativos, incluido un tríptico.'),
  cnciPage(27, 'Portadilla de la sección "Ambientales": diseños pensados para espacios físicos.'),
  cnciPage(28, 'Ambientales: lonas y flyers físicos para Halloween, la bienvenida de alumnos del ciclo septiembre–diciembre 2025 y San Valentín 2025.'),
  cnciPage(29, 'Portadilla de la sección "Contenido digital": diseños para redes sociales, banners y comunicación digital.'),
  cnciPage(30, 'Collage de publicaciones para redes sociales de CNCI con la mascota de la universidad y consejos para estudiar.'),
  cnciPage(31, 'Collage de publicaciones digitales con consejos, datos curiosos y una campaña de prevención del "smishing".'),
  cnciPage(32, 'UI de landing page: diseño "Construye tu futuro desde tu casa" mostrado en una laptop y en vista de página completa.'),
  cnciPage(33, 'Landing page de carreras y su página de agradecimiento "¡Gracias!", mostrada en una laptop.'),
  cnciPage(34, 'Página azul sin texto.'),
  cnciPage(35, 'Anexos: reconocimiento por alto desempeño a nombre de Diego Díaz.'),
  cnciPage(36, 'Página azul sin texto.'),
  cnciPage(37, 'Página final con el nombre Diego Alejandro Díaz Castillo.'),
]

function concept(number: string, width: number, height: number, alt: string, animated = false) {
  return { base: asset(`img/proyectos/conceptos-creativos/portfolio/${number}`), width, height, alt, animated }
}

export const projects: Project[] = [
  {
    slug: 'cnci',
    layout: 'album',
    title: 'Universidad CNCI',
    category: 'Diseño gráfico · Campañas digitales',
    period: 'Enero 2025 – Actualidad',
    summary: 'Landing pages para campañas educativas digitales y materiales gráficos de comunicación institucional.',
    tools: ['figma', 'wp', 'ps', 'ai'],
    cover: {
      src: asset('img/proyectos/cnci/portada.webp'),
      alt: 'Collage de publicaciones para redes sociales de Universidad CNCI sobre consejos de estudio, comunicación efectiva y apps de inteligencia artificial.',
    },
    album: cnciAlbum,
  },
  {
    slug: 'conceptos-creativos',
    layout: 'case',
    title: 'Conceptos creativos',
    summary: 'Selección de conceptos y exploraciones visuales.',
    tools: ['ps', 'ai', 'figma', 'ae'],
    cover: {
      src: asset('img/proyectos/conceptos-creativos/portfolio/01-still.webp'),
      alt: 'Portada azul y amarilla del portafolio de Diego Díaz.',
    },
    strip: [
      concept('01', 1200, 576, 'Portada del portafolio de diseño 2024 de Diego Díaz: retrato en blanco y negro y monograma sobre una composición azul y amarilla.', true),
      concept('02', 1042, 493, 'Diego Díaz presenta su formación, datos de contacto, dominio de programas de diseño, idiomas e intereses.'),
      concept('03', 1200, 236, 'Índice del portafolio: Lover Cake, Outlife, Fraichiz, Buona Mangiata, SpaceSoup y Bové.', true),
      concept('04', 1042, 152, 'Lover Cake: presentación de la marca de repostería en amarillo sobre azul.'),
      concept('05', 1042, 976, 'Lover Cake: logotipo de pastel con corazón en tarjetas, papelería, camisetas, delantal, camioneta y cajas para postres.'),
      concept('06', 1187, 170, 'Outlife: portada del proyecto de identidad para una marca de indumentaria.', true),
      concept('07', 1200, 1987, 'Outlife: chaqueta estampada, paleta cromática, publicaciones en redes, tienda para móvil y planos del punto de venta.', true),
      concept('08', 1042, 157, 'Fraichiz: portada de la identidad visual para una marca de papas fritas.'),
      concept('09', 1042, 2007, 'Fraichiz: construcción del logotipo, colores institucionales y complementarios, áreas de seguridad y bolsa de papas sabor cheddar.'),
      concept('10', 1200, 1279, 'Fraichiz: anuncio de papas fritas sobre amarillo, cartel infantil y vistas frontal y trasera de una camiseta morada.', true),
      concept('11', 1042, 216, 'Buona Mangiata: presentación de la marca de un restaurante italiano.'),
      concept('12', 1042, 1702, 'Buona Mangiata: símbolo de horno de leña, tipografías, variantes del logotipo, colores y diseños para vasos y cajas de pizza.'),
      concept('13', 1200, 186, 'SpaceSoup: portada del proyecto de identidad para una marca de pasta.', true),
      concept('14', 1042, 3033, 'SpaceSoup: logotipo y paleta de inspiración espacial, plano y vistas del empaque de pasta y anuncio con dos niños.'),
      concept('15', 1042, 222, 'Bové: presentación del rediseño del empaque de leche orgánica.'),
      concept('16', 1042, 1649, 'Bové: logotipo con silueta de vaca, paleta de cinco colores y plano desplegado del envase de leche.'),
      concept('17', 1042, 1375, 'Bové: tres vistas del envase azul con ilustraciones de vacas y anuncio de leche orgánica en un campo verde.'),
    ],
    external: {
      label: 'Ver proyecto completo en Behance',
      url: 'https://www.behance.net/gallery/197434867/PORTFOLIO-DD-2024',
      title: 'PORTFOLIO DD 2024',
    },
  },
]

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]
