<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { cv } from '@/data/cv'
import { about } from '@/data/about'
import { useLocalized } from '@/composables/useLocalized'

const { t } = useI18n()
const { l, text } = useLocalized()

/** How many skills from the CV to show on the home page. */
const SKILL_COUNT = 8

/** Whole years since the first developer job in the CV, e.g. 7 for Aug 2019. */
const developerYears = computed(() => {
  const starts = cv.experience
    .filter((entry) => /developer/i.test(entry.title.en))
    .map((entry) => entry.start)
    .sort()
  const [year, month] = (starts[0] ?? '').split('-').map(Number)
  if (!year) return 0
  const now = new Date()
  const months = (now.getFullYear() - year) * 12 + now.getMonth() - ((month ?? 1) - 1)
  return Math.floor(months / 12)
})

/** Quick facts, all taken from the CV so they stay up to date. */
const facts = computed(() => {
  const rows: { label: string; value: string }[] = []
  if (developerYears.value > 0) {
    rows.push({
      label: t('home.experience'),
      value: t('home.experienceValue', developerYears.value),
    })
  }
  const current = cv.experience.find((entry) => !entry.end)
  if (current) {
    rows.push({
      label: t('home.currentJob'),
      value: t('home.currentJobValue', { title: l(current.title), place: text(current.place) }),
    })
  }
  const education = cv.education[0]
  if (education) rows.push({ label: t('home.education'), value: l(education.title) })
  return rows
})
</script>

<template>
  <section class="hero">
    <div class="intro">
      <p class="hello">{{ t('home.hello') }}</p>
      <h1>{{ cv.name }}</h1>
      <p class="headline">{{ l(cv.headline) }}</p>
      <p v-for="(paragraph, i) in about.paragraphs" :key="i" class="about">
        {{ l(paragraph) }}
      </p>
      <div class="actions">
        <RouterLink to="/cv" class="button">{{ t('home.seeCv') }}</RouterLink>
        <RouterLink to="/projects" class="button secondary">{{ t('home.seeProjects') }}</RouterLink>
      </div>
    </div>
    <img :src="cv.photo" :alt="t('cv.photoAlt', { name: cv.name })" class="photo" />
  </section>

  <section v-if="facts.length" class="facts" :aria-label="t('home.facts')">
    <div v-for="fact in facts" :key="fact.label" class="fact">
      <p class="fact-label">{{ fact.label }}</p>
      <p class="fact-value">{{ fact.value }}</p>
    </div>
  </section>

  <section v-if="cv.skills.length" class="skills">
    <h2>{{ t('home.skills') }}</h2>
    <ul class="tags">
      <li v-for="skill in cv.skills.slice(0, SKILL_COUNT)" :key="skill">{{ skill }}</li>
    </ul>
    <RouterLink to="/cv" class="more">{{ t('home.allSkills') }} →</RouterLink>
  </section>
</template>

<style scoped>
/* ---------- Photo and introduction ---------- */

.hero {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 2rem 4rem;
  padding: 2rem 0 1rem;
}

.hello {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--color-muted);
  margin-bottom: 0.25rem;
}

h1 {
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-bottom: 0.4rem;
}

.headline {
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 1.5rem;
}

.about {
  font-size: 1.05rem;
  line-height: 1.7;
  max-width: 60ch;
  margin-bottom: 1rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

/* Round photo with a thin accent-colored ring around it. */
.photo {
  width: 280px;
  height: 280px;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 50%;
  box-shadow:
    0 0 0 6px var(--color-background),
    0 0 0 8px color-mix(in srgb, var(--color-accent) 55%, transparent),
    0 20px 40px -12px rgba(0, 0, 0, 0.35);
}

/* ---------- Quick facts ---------- */

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 1rem;
  margin-top: 3.5rem;
}

.fact {
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-background-soft);
}

.fact p {
  margin: 0;
}

.fact-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-muted);
}

.fact-value {
  margin-top: 0.2rem;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-heading);
  line-height: 1.4;
}

/* ---------- Skills ---------- */

.skills {
  margin-top: 3rem;
}

h2 {
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.more {
  font-weight: 600;
}

/* ---------- Small screens: photo above the text ---------- */

@media (max-width: 720px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 0.5rem;
  }

  .photo {
    order: -1;
    width: 160px;
    height: 160px;
  }

  h1 {
    font-size: 2.2rem;
  }
}
</style>
