import type { Localized } from '@/composables/useLocalized'
import photo from '@/assets/images/profile.jpg'
// Private contact details: only included when running `npm run dev`.
// See src/data/contact.private.example.ts.
import privateContact from 'virtual:private-contact'

/**
 * Dates use the format 'YYYY-MM' (or just 'YYYY') and are shown with month
 * names in the selected language, e.g. "aug. 2022" / "Aug 2022".
 */
export interface CvEntry {
  title: Localized
  /** A plain string for names that are the same in both languages. */
  place: string | Localized
  start: string
  /** Leave out if it is still ongoing. Same as start for a single date. */
  end?: string
  description?: Localized
  /** Extra lines, such as an internship or a grade. */
  details?: Localized[]
  link?: { label: Localized; url: string }
}

export interface CvLanguage {
  name: Localized
  level: Localized
}

export interface ContactInfo {
  email?: string
  phone?: string
  address?: string
  /** Format: 'YYYY-MM-DD'. */
  birthdate?: string
  driversLicense?: string
  linkedin?: string
}

export interface Cv {
  name: string
  headline: Localized
  /** A few lines about yourself, shown under the name. Optional. */
  summary?: Localized
  photo: string
  /**
   * PUBLIC: what is written here is shown on the website and in the PDF.
   * Private details go in src/data/contact.private.ts instead.
   */
  contact: ContactInfo
  experience: CvEntry[]
  education: CvEntry[]
  certificates: CvEntry[]
  other: CvEntry[]
  skills: string[]
  languages: CvLanguage[]
}

export const cv: Cv = {
  name: 'Thomas Crone Larsen',
  headline: {
    da: 'Softwareudvikler',
    en: 'Software developer',
  },
  photo,

  contact: {
    ...privateContact,
    driversLicense: 'B',
    linkedin: 'https://www.linkedin.com/in/crone92',
  },

  experience: [
    {
      title: { da: 'Softwareudvikler', en: 'Software developer' },
      place: 'TietgenSkolen',
      start: '2022-08',
      description: {
        da: 'Udvikling og vedligeholdelse af system til efter- og videreuddannelse. Arbejde med PHP, REST API, SQL, React, JavaScript, HTML og CSS.',
        en: 'Development and maintenance of a system for further and continuing education. Working with PHP, REST API, SQL, React, JavaScript, HTML and CSS.',
      },
    },
    {
      title: { da: 'Softwareudvikler', en: 'Software developer' },
      place: 'Universal Robots',
      start: '2022-02',
      end: '2022-07',
      description: {
        da: 'Udvikling og vedligeholdelse af systemer til oplæring og undervisning. Primært arbejde med Azure, Git, Umbraco, SQL og C#.',
        en: 'Development and maintenance of systems for training and teaching. Mainly working with Azure, Git, Umbraco, SQL and C#.',
      },
    },
    {
      title: { da: 'Softwareudvikler', en: 'Software developer' },
      place: 'TietgenSkolen',
      start: '2019-08',
      end: '2022-01',
      description: {
        da: 'Udvikling og vedligeholdelse af systemer til efter- og videreuddannelse. Primært arbejde i PHP, SQL, JavaScript, HTML og CSS.',
        en: 'Development and maintenance of systems for further and continuing education. Mainly working in PHP, SQL, JavaScript, HTML and CSS.',
      },
    },
    {
      title: { da: 'Kundesupporter', en: 'Customer support' },
      place: 'Kviknet.dk ApS',
      start: '2015-09',
      end: '2019-06',
      description: {
        da: 'Studiejob - Support på både mail og telefon samt ordrebehandling. Ca. 12 timer om ugen.',
        en: 'Study job - Support by both email and phone, as well as order processing. About 12 hours a week.',
      },
    },
    {
      title: { da: 'Lagerarbejder (juleassistance)', en: 'Warehouse worker (Christmas temp)' },
      place: 'Eurotoys ApS',
      start: '2014-12',
      end: '2014-12',
      description: {
        da: 'En 2 ugers ansættelse med 36 timer om ugen. Primær funktion som plukker.',
        en: 'A two-week position at 36 hours a week, mainly working as an order picker.',
      },
    },
    {
      title: { da: 'Ungarbejder', en: 'Youth worker' },
      place: 'LokalBrugsen Turup',
      start: '2008-08',
      end: '2010-12',
      description: {
        da: 'Primær funktion var at passe kassen og sætte varer på hylderne.',
        en: 'Mainly working the checkout and stocking the shelves.',
      },
    },
  ],

  education: [
    {
      title: {
        da: 'Professionsbachelor i Webudvikling',
        en: "Bachelor's degree in Web Development",
      },
      place: 'UCL, Seebladsgade',
      start: '2018-02',
      end: '2019-06',
      details: [
        {
          da: 'Herunder et praktikforløb på 3 måneder ved Helphouse ApS, hvor der blev arbejdet i React, Python og Django CMS.',
          en: 'Including a 3-month internship at Helphouse ApS, working with React, Python and Django CMS.',
        },
        { da: 'Afsluttende eksamenskarakter: 12', en: 'Final exam grade: 12' },
      ],
    },
    {
      title: { da: 'Datamatiker', en: 'AP Degree in Computer Science (Datamatiker)' },
      place: 'UCL, Seebladsgade',
      start: '2015-09',
      end: '2018-01',
      details: [
        {
          da: 'Herunder et praktikforløb på 3 måneder ved Kviknet.dk ApS, hvor der blev arbejdet i PHP, JavaScript, Linux med mere.',
          en: 'Including a 3-month internship at Kviknet.dk ApS, working with PHP, JavaScript, Linux and more.',
        },
        { da: 'Afsluttende eksamenskarakter: 10', en: 'Final exam grade: 10' },
      ],
      link: {
        label: {
          da: 'Blogindlæg fra chefen i virksomheden om en opgave, jeg lavede',
          en: "Blog post (in Danish) by the company's manager about a task I did",
        },
        url: 'https://www.version2.dk/blog/praktikantopgaven-danmarkskort-1081224',
      },
    },
    {
      title: { da: 'IT/data-grundforløb', en: 'IT/data basic vocational course' },
      place: 'SDE, Petersmindevej',
      start: '2015-01',
      end: '2015-07',
      details: [
        {
          da: 'Gennemførte kun grundforløbet, da jeg skiftede uddannelse til datamatiker for at arbejde mere med softwareudvikling.',
          en: 'Only completed the basic course, as I switched to Computer Science to work more with software development.',
        },
        {
          da: 'Gennemført grundforløb med karakteren 12.',
          en: 'Completed the basic course with the grade 12.',
        },
      ],
    },
    {
      title: { da: 'Robotingeniør', en: 'Robotics engineering' },
      place: {
        da: 'SDU - Det Tekniske Fakultet, Odense',
        en: 'SDU - Faculty of Engineering, Odense',
      },
      start: '2014-09',
      end: '2014-12',
      details: [
        {
          da: 'Ikke afsluttet grundet skift af uddannelse.',
          en: 'Not completed due to a change of education.',
        },
      ],
    },
    {
      title: { da: 'Værnepligtig', en: 'Military service (conscript)' },
      place: 'Holstebro',
      start: '2014-02',
      end: '2014-05',
      details: [
        {
          da: 'Fik herunder uddannelse i brand og redning og erhvervede mig et førstehjælpsbevis.',
          en: 'Including training in firefighting and rescue, and a first aid certificate.',
        },
        { da: 'Slutkarakter: B2', en: 'Final grade: B2' },
      ],
    },
    {
      title: { da: 'HTX', en: 'HTX (technical upper secondary school)' },
      place: 'Odense Tekniske Gymnasium',
      start: '2010-08',
      end: '2013-06',
      details: [
        {
          da: 'Linje: Matematik A, Kemi A, Fysik B. Valgfag: Engelsk A, Maskinteknik A, Idræt C.',
          en: 'Line: Mathematics A, Chemistry A, Physics B. Electives: English A, Mechanical Engineering A, Sports C.',
        },
        { da: 'Gennemsnit: 8,2', en: 'Grade average: 8.2' },
      ],
    },
  ],

  certificates: [
    {
      title: {
        da: 'CCNA Routing and Switching: Introduction to Networks',
        en: 'CCNA Routing and Switching: Introduction to Networks',
      },
      place: 'Cisco',
      start: '2015-05',
      end: '2015-05',
    },
  ],

  other: [
    {
      title: { da: 'Lysmand', en: 'Lighting technician' },
      place: 'Mobildiskotek Dreams',
      start: '2009-06',
      end: '2014',
      description: {
        da: 'Primært arbejdet med pakning og opsætning af professionelt lyd- og lysudstyr samt styring og programmering af dette.',
        en: 'Mainly packing and setting up professional sound and lighting equipment, as well as operating and programming it.',
      },
    },
  ],

  skills: [
    'PHP',
    'SQL',
    'JavaScript',
    'React',
    'REST API',
    'HTML',
    'CSS',
    'C#',
    'Azure',
    'Umbraco',
    'Git',
    'Python',
    'Django CMS',
    'Linux',
  ],

  languages: [
    {
      name: { da: 'Dansk', en: 'Danish' },
      level: { da: 'Tale, læse, skrive', en: 'Spoken and written' },
    },
    {
      name: { da: 'Engelsk', en: 'English' },
      level: { da: 'Tale, læse, skrive', en: 'Spoken and written' },
    },
  ],
}
