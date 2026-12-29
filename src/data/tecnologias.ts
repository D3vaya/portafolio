import type { ImageMetadata } from "astro"

// Logos oficiales de cada tecnología, guardados en src/assets/tech.
// Vienen de Devicon (MIT), Simple Icons (CC0) y SVGL; cada marca es de su dueño.
const archivos = import.meta.glob<{ default: ImageMetadata }>("../assets/tech/*.svg", { eager: true })

const NOMBRES = {
  angular: "Angular",
  astro: "Astro",
  aws: "AWS",
  cakephp: "CakePHP",
  chrome: "Chrome",
  claude: "Claude",
  css: "CSS",
  discord: "Discord",
  elixir: "Elixir",
  express: "Express",
  ffmpeg: "FFmpeg",
  figma: "Figma",
  firebase: "Firebase",
  firecrawl: "Firecrawl",
  gatsby: "Gatsby",
  gcp: "Google Cloud",
  git: "Git",
  github: "GitHub",
  "github-actions": "GitHub Actions",
  go: "Go",
  graphql: "GraphQL",
  groq: "Groq",
  gsap: "GSAP",
  html: "HTML",
  instagram: "Instagram",
  java: "Java",
  javascript: "JavaScript",
  laravel: "Laravel",
  mapbox: "Mapbox",
  mcp: "Model Context Protocol",
  mongodb: "MongoDB",
  mysql: "MySQL",
  nextjs: "Next.js",
  nodejs: "Node.js",
  php: "PHP",
  phoenix: "Phoenix",
  playwright: "Playwright",
  pnpm: "pnpm",
  postgresql: "PostgreSQL",
  pwa: "PWA",
  react: "React",
  redis: "Redis",
  resend: "Resend",
  supabase: "Supabase",
  svelte: "Svelte",
  tailwind: "Tailwind CSS",
  typescript: "TypeScript",
  upstash: "Upstash Redis",
  vercel: "Vercel",
  vitest: "Vitest",
  vue: "Vue",
  youtube: "YouTube",
} as const

export type IdTecnologia = keyof typeof NOMBRES

// Una tecnología en una lista: su identificador, o el identificador con el nombre que lleva en ese proyecto
// (por ejemplo, la versión: ["nextjs", "Next.js 16"])
export type ItemStack = IdTecnologia | [IdTecnologia, string]

export function tecnologia(item: ItemStack) {
  const [id, nombre] = typeof item === "string" ? [item, NOMBRES[item]] : item
  const logo = archivos[`../assets/tech/${id}.svg`]?.default
  if (!logo) throw new Error(`Falta el logo de ${id} en src/assets/tech`)
  return { id, nombre, logo }
}
