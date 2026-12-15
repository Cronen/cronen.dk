import type { Localized } from '@/composables/useLocalized'

// PLACEHOLDER CONTENT: replace with your own words.
// Shown on the home page next to your photo. Name, title and photo come from
// cv.ts, and so do the quick facts under the text.

export interface About {
  /** A few short paragraphs about you, shown under your name. */
  paragraphs: Localized[]
}

export const about: About = {
  paragraphs: [
    {
      da: 'Jeg er softwareudvikler med flere års erfaring i at bygge og vedligeholde webløsninger – fra databasen og API’et til den brugerflade, folk rent faktisk klikker rundt i. Til daglig udvikler jeg systemer til efter- og videreuddannelse hos TietgenSkolen.',
      en: 'I’m a software developer with several years of experience building and maintaining web solutions – from the database and the API to the interface people actually click around in. Day to day, I develop systems for further and continuing education at TietgenSkolen.',
    },
    {
      da: 'Jeg kan lide at gøre komplicerede ting enkle at bruge, og jeg trives bedst, når jeg kan følge en opgave hele vejen fra idé til færdig løsning. [Skriv et par linjer om, hvad der driver dig, og hvad du laver, når du ikke koder.]',
      en: 'I enjoy making complicated things simple to use, and I’m at my best when I can follow a task all the way from idea to finished solution. [Write a few lines about what drives you and what you do when you’re not coding.]',
    },
  ],
}
