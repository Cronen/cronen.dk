<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { cv, type CvEntry } from '@/data/cv'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useI18n()
const { l, text } = useLocalized()

/**
 * Formats a date with the month name capitalized, which Danish leaves in
 * lowercase: "Aug. 2022" instead of "aug. 2022". Used for the CV entry dates.
 */
function formatDate(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale.value, options)
    .formatToParts(date)
    .map(({ type, value }) =>
      type === 'month' ? value.charAt(0).toLocaleUpperCase(locale.value) + value.slice(1) : value,
    )
    .join('')
}

/** '2022-08' becomes "Aug. 2022" / "Aug 2022"; '2014' stays "2014". */
function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number)
  if (!year || !month) return value
  return formatDate(new Date(year, month - 1), { month: 'short', year: 'numeric' })
}

/** '2022-08' becomes 2022 * 12 + 7; undefined when the month is missing. */
function monthNumber(value: string) {
  const [year, month] = value.split('-').map(Number)
  return year && month ? year * 12 + month - 1 : undefined
}

/**
 * How long an entry lasted, e.g. "2 years, 5 months" / "2 år og 5 måneder".
 * Empty for single dates and for dates without a month, where it would be a guess.
 */
function duration(entry: CvEntry) {
  if (entry.end === entry.start) return ''
  const now = new Date()
  const start = monthNumber(entry.start)
  const end = entry.end ? monthNumber(entry.end) : now.getFullYear() * 12 + now.getMonth()
  if (start === undefined || end === undefined || end < start) return ''
  const total = end - start + 1
  const parts: string[] = []
  if (total >= 12) parts.push(t('cv.duration.years', Math.floor(total / 12)))
  if (total % 12) parts.push(t('cv.duration.months', total % 12))
  return parts.length === 2 ? t('cv.duration.join', { a: parts[0], b: parts[1] }) : parts[0]
}

const contactRows = computed(() => {
  const c = cv.contact
  const rows: { key: string; value: string; href?: string }[] = []
  if (c.email) rows.push({ key: 'email', value: c.email, href: `mailto:${c.email}` })
  if (c.phone)
    rows.push({ key: 'phone', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` })
  if (c.address) rows.push({ key: 'address', value: c.address })
  if (c.birthdate) {
    // Plain formatting: the month stays lowercase in Danish ("31. december 1992").
    const value = new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }).format(
      new Date(`${c.birthdate}T12:00:00`),
    )
    rows.push({ key: 'birthdate', value })
  }
  if (c.driversLicense) rows.push({ key: 'driversLicense', value: c.driversLicense })
  if (c.linkedin) {
    rows.push({
      key: 'linkedin',
      value: c.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
      href: c.linkedin,
    })
  }
  return rows
})

/**
 * With only a few public contact fields (the production build, where the
 * private ones are left out), they sit under the headline instead of in a
 * full-width band that would look mostly empty.
 */
const compactContact = computed(() => contactRows.value.length <= 3)

const sections = [
  { key: 'cv.experience', entries: cv.experience },
  { key: 'cv.education', entries: cv.education },
  { key: 'cv.certificates', entries: cv.certificates },
  { key: 'cv.other', entries: cv.other },
].filter((section) => section.entries.length > 0)

function printCv() {
  window.print()
}

// Browsers use the tab title as the PDF's file name, so while printing it is
// changed to e.g. "Thomas Crone Larsen - CV" instead of "CV | cronen.dk".
let normalTitle = ''
function beforePrint() {
  normalTitle = document.title
  document.title = `${cv.name} - ${t('cv.title')}`
}
function afterPrint() {
  document.title = normalTitle
}
onMounted(() => {
  window.addEventListener('beforeprint', beforePrint)
  window.addEventListener('afterprint', afterPrint)
})
onUnmounted(() => {
  window.removeEventListener('beforeprint', beforePrint)
  window.removeEventListener('afterprint', afterPrint)
})
</script>

<template>
  <article class="cv">
    <div class="print-bar no-print">
      <button type="button" class="button" @click="printCv">{{ t('cv.downloadPdf') }}</button>
      <span class="muted">{{ t('cv.pdfHint') }}</span>
    </div>

    <header class="cv-header" :class="{ compact: compactContact }">
      <img :src="cv.photo" :alt="t('cv.photoAlt', { name: cv.name })" class="photo" />
      <div class="intro">
        <h1>{{ cv.name }}</h1>
        <p class="headline">{{ l(cv.headline) }}</p>
        <p v-if="cv.summary" class="summary">{{ l(cv.summary) }}</p>
      </div>
      <dl v-if="contactRows.length" class="contact">
        <div v-for="row in contactRows" :key="row.key">
          <dt>{{ t(`cv.contact.${row.key}`) }}</dt>
          <dd>
            <a v-if="row.href" :href="row.href">{{ row.value }}</a>
            <template v-else>{{ row.value }}</template>
          </dd>
        </div>
      </dl>
    </header>

    <section v-for="section in sections" :key="section.key">
      <h2>{{ t(section.key) }}</h2>
      <ol class="entries">
        <li
          v-for="entry in section.entries"
          :key="entry.start + text(entry.place)"
          class="entry"
        >
          <div class="when">
            <p class="period">
              <time :datetime="entry.start">{{ formatMonth(entry.start) }}</time>
              <span v-if="entry.end !== entry.start" class="until">
                –
                <time v-if="entry.end" :datetime="entry.end">{{ formatMonth(entry.end) }}</time>
                <span v-else class="present">{{ t('cv.present') }}</span>
              </span>
            </p>
            <p v-if="duration(entry)" class="duration">{{ duration(entry) }}</p>
          </div>
          <div class="what">
            <h3>{{ l(entry.title) }}</h3>
            <p class="place">{{ text(entry.place) }}</p>
            <p v-if="entry.description" class="description">{{ l(entry.description) }}</p>
            <ul v-if="entry.details?.length" class="details">
              <li v-for="(detail, i) in entry.details" :key="i">{{ l(detail) }}</li>
            </ul>
            <p v-if="entry.link" class="link">
              <a :href="entry.link.url" target="_blank" rel="noopener">{{ l(entry.link.label) }}</a>
              <span class="print-url">{{ entry.link.url }}</span>
            </p>
          </div>
        </li>
      </ol>
    </section>

    <div class="columns">
      <section>
        <h2>{{ t('cv.skills') }}</h2>
        <ul class="tags">
          <li v-for="skill in cv.skills" :key="skill">{{ skill }}</li>
        </ul>
      </section>

      <section v-if="cv.languages.length">
        <h2>{{ t('cv.languages') }}</h2>
        <dl class="languages">
          <div v-for="language in cv.languages" :key="language.name.en">
            <dt>{{ l(language.name) }}</dt>
            <dd>{{ l(language.level) }}</dd>
          </div>
        </dl>
      </section>
    </div>
  </article>
</template>

<style scoped>
/* ---------- Header ---------- */

.cv-header {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1.5rem 2rem;
  align-items: center;
}

.photo {
  width: 150px;
  height: 150px;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 50%;
}

h1 {
  font-size: 2.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 0.2rem;
}

.headline {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 0;
}

.summary {
  margin: 0.75rem 0 0;
  max-width: 60ch;
}

.contact {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: 0.75rem 1.5rem;
  padding: 1rem 0;
  border-block: 1px solid var(--color-border);
}

.contact dt,
.languages dt {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-muted);
}

.contact dd,
.languages dd {
  margin: 0;
  color: var(--color-heading);
}

/* Few contact fields: placed under the name and headline, beside the photo. */
.cv-header.compact {
  row-gap: 0.9rem;
}

.compact .photo {
  grid-row: span 2;
}

.compact .intro {
  align-self: end;
}

.cv-header.compact .contact {
  grid-column: 2;
  align-self: start;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2.5rem;
  padding: 0;
  border: none;
}

/* ---------- Sections ---------- */

section {
  margin-top: 3rem;
}

h2 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
}

/* A thin line that runs from the heading to the right edge. */
h2::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

/* ---------- Entries: dates on the left, content on the right ---------- */

.entries {
  list-style: none;
  padding: 0;
}

.entry {
  display: grid;
  grid-template-columns: 11rem 1fr;
  gap: 0.25rem 2rem;
  padding: 1.1rem 0;
}

.entry + .entry {
  border-top: 1px dashed var(--color-border);
}

.when p {
  margin: 0;
}

.period {
  font-weight: 600;
  color: var(--color-heading);
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

/* A date never splits ("Aug." / "2008"); a range may wrap only at the dash. */
.period time,
.until {
  white-space: nowrap;
}

.present {
  color: var(--color-accent);
}

.duration {
  font-size: 0.85rem;
  color: var(--color-muted);
}

h3 {
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.35;
}

.place {
  font-weight: 500;
  color: var(--color-accent);
  margin-bottom: 0.4rem;
}

.description,
.link {
  margin-bottom: 0.25rem;
  max-width: 70ch;
}

.details {
  margin: 0.25rem 0 0;
  padding-left: 1.1rem;
  max-width: 70ch;
}

.details li + li {
  margin-top: 0.2rem;
}

.details li::marker {
  color: var(--color-muted);
}

.print-url {
  display: none;
}

/* ---------- Skills and languages ---------- */

.columns {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 0 3rem;
}

.languages {
  display: grid;
  gap: 0.75rem;
}

/* ---------- Print button ---------- */

.print-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  margin-bottom: 2rem;
  font-size: 0.9rem;
}

.print-bar .button {
  border: none;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.45rem 0.95rem;
  cursor: pointer;
}

/* ---------- Small screens: dates above the content ---------- */

@media (max-width: 640px) {
  .cv-header {
    grid-template-columns: 1fr;
  }

  .photo {
    width: 110px;
    height: 110px;
  }

  .compact .photo {
    grid-row: auto;
  }

  .cv-header.compact .contact {
    grid-column: 1;
  }

  h1 {
    font-size: 1.9rem;
  }

  .entry {
    grid-template-columns: 1fr;
  }

  .when {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 0.6rem;
  }

  .columns {
    grid-template-columns: 1fr;
  }
}

/* ---------- Print / PDF ---------- */

@media print {
  .photo {
    width: 105px;
    height: 105px;
  }

  h1 {
    font-size: 22pt;
  }

  .headline {
    font-size: 13pt;
  }

  .contact {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.4rem 1rem;
    padding: 0.6rem 0;
  }

  section {
    margin-top: 1.4rem;
  }

  h2 {
    font-size: 13pt;
    margin-bottom: 0.3rem;
    break-after: avoid;
  }

  .entry {
    grid-template-columns: 9.25rem 1fr;
    gap: 0 1.25rem;
    padding: 0.55rem 0;
    /* Keep each job or education entry on one page. */
    break-inside: avoid;
  }

  h3 {
    font-size: 11pt;
  }

  .place {
    margin-bottom: 0.15rem;
  }

  .columns {
    grid-template-columns: 2fr 1fr;
  }

  /* On paper a link can't be clicked, so print the address after it. */
  .print-url {
    display: block;
    font-size: 0.85em;
    color: var(--color-muted);
  }
}
</style>
