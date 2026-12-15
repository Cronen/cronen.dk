import type { Localized } from '@/composables/useLocalized'

// Each project gets its own page at /projects/<slug>.

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  /** Used in the URL: lowercase letters, numbers and hyphens only. */
  slug: string
  title: Localized
  year: number
  /** One or two sentences, shown on the projects list. */
  summary: Localized
  /** The full documentation. Separate paragraphs with a blank line. */
  description: Localized
  technologies: string[]
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    slug: 'cronen-dk',
    title: { da: 'cronen.dk – min personlige hjemmeside', en: 'cronen.dk – my personal website' },
    year: 2026,
    summary: {
      da: 'Den side, du kigger på lige nu: mit første projekt bygget med Claude Code og en AI-first tilgang til udvikling.',
      en: 'The site you are looking at right now: my first project built with Claude Code and an AI-first approach to development.',
    },
    description: {
      da: 'Denne hjemmeside er mit introduktionsprojekt til at kode med Claude Code. I stedet for at skrive hver linje selv har jeg arbejdet AI-first: jeg beskriver, hvad jeg vil have, og Claude Code skriver koden, mens jeg styrer retningen, stiller krav og vurderer resultatet.\n\nSiden er bygget med Vue 3, TypeScript og Vite og findes på både dansk og engelsk. Den har et CV, som kan gemmes som PDF direkte fra browseren, og en projektside som denne. Den bygges til helt almindelige statiske filer, så den kan ligge på ethvert webhotel uden en server bag.\n\nUndervejs har der været mange små beslutninger, som er typiske for et rigtigt projekt: personlige oplysninger som telefonnummer og adresse vises kun, når jeg kører siden lokalt, så de kan komme med på det printede CV uden at ende på nettet eller i Git. Siden er også sat op, så den ikke dukker op i søgemaskiner.\n\nDet vigtigste, jeg har lært, er, at AI-first udvikling ikke betyder, at man slipper for at tænke. Arbejdet flytter sig fra at skrive koden til at formulere klare krav, gennemgå ændringerne og fange det, der ikke helt sidder i skabet.',
      en: 'This website is my introductory project for coding with Claude Code. Instead of writing every line myself, I have worked AI-first: I describe what I want, and Claude Code writes the code, while I set the direction, define the requirements and review the result.\n\nThe site is built with Vue 3, TypeScript and Vite and is available in both Danish and English. It has a CV that can be saved as a PDF straight from the browser, and a projects section like this one. It builds to plain static files, so it can run on any web host without a server behind it.\n\nAlong the way there were many small decisions typical of a real project: personal details such as my phone number and address are only shown when I run the site locally, so they can be on the printed CV without ending up online or in Git. The site is also set up to stay out of search engines.\n\nThe most important thing I have learned is that AI-first development does not mean you get to stop thinking. The work moves from writing the code to stating clear requirements, reviewing the changes and catching what is not quite right.',
    },
    technologies: ['Claude Code', 'Vue 3', 'TypeScript', 'CSS'],
  },
]

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
