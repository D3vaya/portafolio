// Descarga el calendario público de contribuciones de GitHub y lo guarda en
// src/data/contribuciones.json, que es lo que dibuja la sección de código abierto.
// Corre antes de cada build. Si GitHub no responde o cambia su HTML, avisa y deja
// la copia anterior: el build no depende de la red.
import { readFile, writeFile } from "node:fs/promises"

const raiz = new URL("../", import.meta.url)
const destino = new URL("src/data/contribuciones.json", raiz)

const cv = JSON.parse(await readFile(new URL("cv.json", raiz), "utf8"))
const usuario = cv.basics.profiles.find((p) => p.network === "GitHub").username

const atributo = (etiqueta, nombre) => etiqueta.match(new RegExp(`\\s${nombre}="([^"]*)"`))?.[1]

async function descargar() {
  const res = await fetch(`https://github.com/users/${usuario}/contributions`, {
    headers: { "user-agent": "astro-build", accept: "text/html" },
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) throw new Error(`GitHub respondió ${res.status}`)
  const html = await res.text()

  // Cada día es una celda con su fecha y su nivel (0 a 4); la cantidad exacta va en un tooltip aparte
  const cantidades = new Map()
  for (const [, id, texto] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    cantidades.set(id, Number(texto.trim().match(/^\d+/)?.[0] ?? 0))
  }
  const dias = [...html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)]
    .map(([celda]) => [atributo(celda, "data-date"), Number(atributo(celda, "data-level")), cantidades.get(atributo(celda, "id")) ?? 0])
    .filter(([fecha]) => fecha)
    .sort((a, b) => a[0].localeCompare(b[0]))

  if (dias.length < 300) throw new Error(`solo se leyeron ${dias.length} días: el HTML de GitHub pudo cambiar`)

  const suma = dias.reduce((t, d) => t + d[2], 0)
  const titular = html.match(/([\d,.]+)\s+contributions?\s+in the last year/)?.[1]
  const total = titular ? Number(titular.replace(/[,.]/g, "")) : suma

  return { usuario, actualizado: dias.at(-1)[0], total, dias }
}

try {
  const datos = await descargar()
  // Una semana por línea, para que los cambios se lean en un diff
  const filas = []
  for (let i = 0; i < datos.dias.length; i += 7) filas.push("    " + datos.dias.slice(i, i + 7).map((d) => JSON.stringify(d)).join(", "))
  const { dias, ...resto } = datos
  const json = JSON.stringify(resto, null, 2).replace(/\n}$/, `,\n  "dias": [\n${filas.join(",\n")}\n  ]\n}\n`)
  await writeFile(destino, json)
  console.log(`Contribuciones: ${datos.total} en ${datos.dias.length} días, hasta el ${datos.actualizado}`)
} catch (error) {
  console.warn(`Contribuciones sin actualizar (${error.message}). Se usa la copia guardada.`)
}
