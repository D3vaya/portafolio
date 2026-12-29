export interface Repo {
  nombre: string
  url: string
  resumen: string
  // Dónde verlo funcionando, si está publicado
  demo?: { texto: string; url: string }
}

const gh = (nombre: string) => `https://github.com/D3vaya/${nombre}`

export const repos: Repo[] = [
  {
    nombre: "pennants",
    url: gh("pennants"),
    resumen: "271 banderas de países en cuatro formas, como SVG, PNG, CSS, componente de React o Web Component.",
    demo: { texto: "Documentación", url: "https://d3vaya.github.io/pennants/" },
  },
  {
    nombre: "jam",
    url: gh("jam"),
    resumen: "Juego web isométrico en el que diriges los semáforos de una ciudad.",
    demo: { texto: "Jugar", url: "https://jam-ashen-pi.vercel.app/" },
  },
  {
    nombre: "adelgazapix",
    url: gh("adelgazapix"),
    resumen: "Arrastras imágenes PNG y las devuelve en WebP, de a una o en un ZIP.",
    demo: { texto: "Probar", url: "https://pixel-gym-alpha.vercel.app/" },
  },
  {
    nombre: "CPU-8bits",
    url: gh("CPU-8bits"),
    resumen: "Guía para construir una CPU de 8 bits en TypeScript, desde los transistores hasta un sistema operativo.",
  },
]

// Ejercicios en Elixir
export const elixir = ["chess", "tetris", "elevator_simulator", "mastery"].map((nombre) => ({ nombre, url: gh(nombre) }))

export const otrosSitios = [
  {
    nombre: "guias.jcayala.dev",
    url: "https://guias.jcayala.dev",
    resumen: "Guías interactivas de Claude Code y de Git, con animaciones y laboratorio.",
  },
  {
    nombre: "monoke.vet",
    url: "https://monoke.vet/",
    resumen: "Ficha clínica universal para las mascotas de Chile, legible en cualquier clínica.",
  },
]
