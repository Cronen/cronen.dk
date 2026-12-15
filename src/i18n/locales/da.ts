import type en from './en'

const da: typeof en = {
  site: {
    name: 'cronen.dk',
  },
  nav: {
    home: 'Forside',
    cv: 'CV',
    projects: 'Projekter',
    language: 'Sprog',
    main: 'Hovedmenu',
  },
  home: {
    title: 'Velkommen',
    hello: 'Hej, jeg er',
    seeCv: 'Se mit CV',
    seeProjects: 'Se mine projekter',
    facts: 'Kort om mig',
    experience: 'Erfaring',
    experienceValue: '{n}+ år som udvikler | {n}+ år som udvikler',
    currentJob: 'Lige nu',
    currentJobValue: '{title} hos {place}',
    education: 'Uddannelse',
    skills: 'Det arbejder jeg med',
    allSkills: 'Se hele CV’et',
  },
  cv: {
    title: 'CV',
    experience: 'Erhvervserfaring',
    education: 'Uddannelse og kurser',
    certificates: 'Certifikater',
    other: 'Andet',
    skills: 'Kompetencer',
    languages: 'Sprog',
    present: 'Nu',
    duration: {
      years: '{n} år | {n} år',
      months: '{n} måned | {n} måneder',
      join: '{a} og {b}',
    },
    photoAlt: 'Billede af {name}',
    contact: {
      email: 'E-mail',
      phone: 'Mobil',
      address: 'Adresse',
      birthdate: 'Fødselsdato',
      driversLicense: 'Kørekort',
      linkedin: 'LinkedIn',
    },
    downloadPdf: 'Download som PDF',
    pdfHint: 'Åbner printvinduet. Vælg "Gem som PDF" som printer.',
  },
  projects: {
    title: 'Projekter',
    intro: 'Et udvalg af projekter, jeg har lavet, med dokumentation for hvert enkelt.',
    readMore: 'Læs mere',
    back: 'Tilbage til projekter',
    links: 'Links',
    technologies: 'Teknologier',
    empty: 'Ingen projekter endnu.',
  },
  notFound: {
    title: 'Siden blev ikke fundet',
    text: 'Siden, du leder efter, findes ikke.',
    home: 'Gå til forsiden',
  },
}

export default da
