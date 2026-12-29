import type { ImageMetadata } from "astro"
import latam from "@/assets/proyectos/latam.webp"
import news from "@/assets/proyectos/news.webp"
import studio from "@/assets/proyectos/studio.webp"
import type { ItemStack } from "@/data/tecnologias"

// Quién ejecuta un paso: una tarea con horario, el editor IA o código que comprueba una regla
export type Actor = "tarea" | "ia" | "codigo"

export interface Paso {
  nombre: string
  quien: Actor
  cuando: string
  detalle: string
}

export interface Proyecto {
  id: string
  // Etiqueta corta: la que lleva el meeple en el tablero de la portada
  corto: string
  dominio: string
  url: string
  // Para qué sirve dentro de la comunidad
  verbo: string
  resumen: string
  datos: { nombre: string; valor: string }[]
  // Con qué está construido y qué servicios de terceros usa
  stack: ItemStack[]
  conecta?: ItemStack[]
  // Uso real del sitio, con la fecha en que se tomó
  cifras?: { fecha: string; lista: { valor: string; nombre: string }[] }
  // El recorrido que el sitio hace solo, paso a paso
  flujo?: { titulo: string; pasos: Paso[]; persona: string }
  captura: ImageMetadata
  alt: string
}

// Los tres sitios de Carcassonne que mantengo en producción. Primero el diario, que funciona sin intervención.
// Lo que se cuenta de cada uno sale de sus diagramas de arquitectura (diciembre de 2026).
// Las cifras de Carcassonne Latam son las que mostraba su portada el 29 de diciembre de 2026.
export const proyectos: Proyecto[] = [
  {
    id: "news",
    corto: "news",
    dominio: "carca.news",
    url: "https://carca.news/",
    verbo: "informarse",
    resumen:
      "Un diario de Carcassonne que se arma solo. Recolecta noticias y partidas de todo el mundo, un editor IA las verifica y las escribe, y salen publicadas en cinco idiomas con sus posts y videos de Instagram. Nadie aprieta un botón.",
    datos: [
      {
        nombre: "Editor IA",
        valor: "Claude Code como tarea programada en la nube, dos veces al día. Trabaja con reglas editoriales escritas en el repositorio.",
      },
      {
        nombre: "Instagram",
        valor:
          "Cada mañana se planifican los posts del día. El video de cada previa se graba cuadro a cuadro con HyperFrames en GitHub Actions, y el editor IA lo revisa contra los datos oficiales antes de aprobarlo.",
      },
      {
        nombre: "Resultados",
        valor: "Los revisa el código, sin IA: el Reel sale solo si el motor de reglas llega al mismo marcador que la fuente oficial.",
      },
      {
        nombre: "Vigilancia",
        valor: "Cada dos horas una tarea comprueba que el recolector y el editor sigan vivos, y avisa por Discord si algo falla.",
      },
      { nombre: "Secciones", valor: "Ranking mundial, partidos entre selecciones, copas, agenda y hemeroteca" },
    ],
    stack: [
      ["nextjs", "Next.js 16"],
      "react",
      "typescript",
      "vercel",
      "supabase",
      "postgresql",
      ["claude", "Claude Code"],
      "firecrawl",
      "github-actions",
      "gsap",
      ["chrome", "Chrome sin ventana"],
      "ffmpeg",
      "nodejs",
      "pnpm",
      "vitest",
    ],
    conecta: ["youtube", "instagram", "discord"],
    flujo: {
      titulo: "Cómo se publica una noticia sin que nadie la toque",
      pasos: [
        {
          nombre: "Recolecta",
          quien: "tarea",
          cuando: "cada 6 horas",
          detalle: "Lee blogs, canales RSS, YouTube y la API de carcassonne.gg, y guarda lo que encuentra como candidatas.",
        },
        {
          nombre: "Extrae",
          quien: "ia",
          cuando: "08:00 y 20:00",
          detalle:
            "Descarta las candidatas repetidas y las que no son del tema. De las que quedan lee la fuente completa: la página, hasta seis subpáginas y sus imágenes.",
        },
        {
          nombre: "Decide",
          quien: "ia",
          cuando: "por cada nota",
          detalle:
            "Verifica lo que leyó y aplica las reglas editoriales. Si la nota las cumple, sigue adelante. Si no, queda rechazada y el aviso llega a Discord.",
        },
        {
          nombre: "Escribe",
          quien: "ia",
          cuando: "por cada nota",
          detalle: "Título, bajada, cuerpo y puntos clave en español de Chile, con portada y galería de imágenes.",
        },
        {
          nombre: "Traduce",
          quien: "ia",
          cuando: "por cada nota",
          detalle: "En un paso aparte, cada nota pasa al inglés, portugués, alemán y francés.",
        },
        {
          nombre: "Publica",
          quien: "codigo",
          cuando: "al terminar",
          detalle:
            "El sitio renueva solo las páginas que cambiaron, avisa a los buscadores y manda la notificación a quienes siguen cada edición.",
        },
      ],
      persona: "aceptar una fuente nueva, publicar algo que la IA rechazó o cancelar un post antes de que salga.",
    },
    captura: news,
    alt: "Portada de carca.news con forma de diario: cabecera, ranking mundial, resultados entre selecciones y la noticia principal.",
  },
  {
    id: "latam",
    corto: "latam",
    dominio: "carcassonne-latam.com",
    url: "https://carcassonne-latam.com/",
    verbo: "jugar",
    resumen:
      "Carcassonne online, uno contra uno, gratis y en español. Nació en Chile para Latinoamérica y hoy juega gente de todo el mundo. Es un proyecto de la comunidad, sin fines de lucro.",
    datos: [
      { nombre: "Partidas", valor: "Rápidas, oficiales con reloj, por turnos o contra el bot" },
      { nombre: "Competencia", valor: "Ranking, ligas y torneos suizos o de eliminación directa" },
      {
        nombre: "Motor",
        valor:
          "Las mismas reglas corren en el navegador y en el servidor. El navegador propone y el servidor vuelve a jugar la partida entera antes de aceptar cada jugada, así nadie puede hacer una ilegal.",
      },
      {
        nombre: "En vivo",
        valor: "Cada jugada llega al rival por Supabase Realtime. Si la conexión se corta, el tablero pide la partida completa al volver.",
      },
      {
        nombre: "Bot",
        valor:
          "Tres niveles de cálculo sobre el mismo motor, no un modelo de lenguaje. Hay una capa con IA para el nivel avanzado y está apagada: demoraba cada jugada y no jugaba mejor.",
      },
      {
        nombre: "Tareas",
        valor: "21 tareas programadas juntan rivales, cierran partidas abandonadas, resuelven cruces de torneo y vigilan errores.",
      },
      { nombre: "Escuela", valor: "Reglas desde cero, guías por nivel y escenarios para practicar jugadas" },
    ],
    stack: [
      ["nextjs", "Next.js 16"],
      ["react", "React 19"],
      "typescript",
      "tailwind",
      "vercel",
      "supabase",
      "postgresql",
      "upstash",
      "resend",
      ["pwa", "App instalable"],
      "ffmpeg",
      "groq",
      "github-actions",
      "vitest",
      "playwright",
    ],
    conecta: ["mapbox", "instagram", "discord"],
    cifras: {
      fecha: "29 de diciembre de 2026",
      lista: [
        { valor: "711", nombre: "partidas jugadas" },
        { valor: "154", nombre: "jugadores registrados" },
        { valor: "11", nombre: "países" },
      ],
    },
    captura: latam,
    alt: "Portada de Carcassonne Latam: el titular «La mesa está puesta», un tablero de losetas y el último duelo jugado.",
  },
  {
    id: "studio",
    corto: "studio",
    dominio: "carca.studio",
    url: "https://carca.studio/es",
    verbo: "aprender",
    resumen:
      "Un libro que se juega. Cada tablero es una partida real que el motor de Carcassonne Latam volvió a jugar loseta por loseta: avanzas, retrocedes y cuentas los puntos por tu cuenta.",
    datos: [
      { nombre: "Tomo I", valor: "Completo y gratis: seis capítulos y una partida entera comentada" },
      {
        nombre: "Motor",
        valor:
          "Comparte con Carcassonne Latam el motor de reglas y el dibujo de las losetas. También analiza partidas para carca.news: busca la loseta que más movió el marcador.",
      },
      { nombre: "Idiomas", valor: "Español, inglés y portugués" },
      { nombre: "Formatos", valor: "Web, PDF y EPUB" },
    ],
    stack: ["nextjs", "react", "typescript", "supabase", "postgresql", "vercel"],
    captura: studio,
    alt: "Portada de carca.studio: el libro «Tomo 1: Lo básico» entre dos tableros de losetas con meeples.",
  },
]
