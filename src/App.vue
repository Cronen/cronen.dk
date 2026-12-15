<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import { usePageTitle } from './composables/usePageTitle'

const { t } = useI18n()
const route = useRoute()

const navLinks = [
  { to: '/', label: 'nav.home' },
  { to: '/cv', label: 'nav.cv' },
  { to: '/projects', label: 'nav.projects' },
]

/** True for the link's own page and the pages under it, e.g. /projects/<slug>. */
function isCurrent(to: string) {
  // Before the first navigation finishes, the route is a placeholder at "/".
  // Waiting avoids "Home" flashing as current when a direct link is opened.
  if (route.matched.length === 0) return false
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

/** "cronen.dk" is shown as "cronen" + ".dk", with the ending in the accent color. */
const siteName = computed(() => {
  const name = t('site.name')
  const dot = name.lastIndexOf('.')
  return dot > 0 ? { base: name.slice(0, dot), tld: name.slice(dot) } : { base: name, tld: '' }
})

// Pages with a fixed title set it in the router. Project pages set their own.
usePageTitle(computed(() => (route.meta.titleKey ? t(route.meta.titleKey) : undefined)))
</script>

<template>
  <header class="site-header no-print">
    <RouterLink to="/" class="site-name">
      {{ siteName.base }}<span class="tld">{{ siteName.tld }}</span>
    </RouterLink>
    <nav :aria-label="t('nav.main')">
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        :class="{ current: isCurrent(link.to) }"
        :aria-current="isCurrent(link.to) ? 'page' : undefined"
      >
        {{ t(link.label) }}
      </RouterLink>
    </nav>
    <LanguageSwitcher />
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style scoped>
/* Stays at the top while scrolling, over a frosted copy of the page. */
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-bottom: 2.5rem;
  padding: 1.25rem 0;
}

/*
 * The background and bottom line span the whole window, while the content
 * stays in line with the page. (body has overflow-x: clip in main.css.)
 */
.site-header::before {
  content: '';
  position: absolute;
  inset: 0 calc(50% - 50vw);
  z-index: -1;
  background: color-mix(in srgb, var(--color-background) 82%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.site-name {
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--color-heading);
}

.site-name:hover {
  text-decoration: none;
}

.tld {
  color: var(--color-accent);
}

nav {
  display: flex;
  gap: 0.35rem;
  flex: 1;
  margin-left: 0.5rem;
}

nav a {
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--color-text);
  transition:
    background-color 0.15s,
    color 0.15s;
}

nav a:hover {
  text-decoration: none;
  color: var(--color-heading);
  background: var(--color-background-mute);
}

/* The current section, including /projects/<slug> under Projects. */
nav a.current {
  color: var(--color-accent);
  font-weight: 600;
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
}

/* Small screens: name and language on the first row, links below. */
@media (max-width: 560px) {
  .site-header {
    flex-wrap: wrap;
    justify-content: space-between;
  }

  nav {
    order: 1;
    flex-basis: 100%;
    margin: 0 -1.1rem;
  }
}
</style>
