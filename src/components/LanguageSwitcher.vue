<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { setLocale, SUPPORTED_LOCALES } from '@/i18n'

const { locale, t } = useI18n()
</script>

<template>
  <div class="language-switcher" role="group" :aria-label="t('nav.language')">
    <button
      v-for="code in SUPPORTED_LOCALES"
      :key="code"
      type="button"
      :lang="code"
      :aria-pressed="locale === code"
      @click="setLocale(code)"
    >
      {{ code.toUpperCase() }}
    </button>
  </div>
</template>

<style scoped>
/* A two-option toggle: the chosen language is a filled pill. */
.language-switcher {
  display: flex;
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-background-soft);
}

button {
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 0.35rem 0.85rem;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--color-muted);
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s;
}

button:hover {
  color: var(--color-heading);
}

button[aria-pressed='true'] {
  background: var(--color-accent);
  color: var(--color-on-accent);
}
</style>
