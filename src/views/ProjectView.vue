<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { findProject } from '@/data/projects'
import { useLocalized } from '@/composables/useLocalized'
import { usePageTitle } from '@/composables/usePageTitle'
import NotFoundView from './NotFoundView.vue'

const props = defineProps<{ slug: string }>()

const { t } = useI18n()
const { l } = useLocalized()

const project = computed(() => findProject(props.slug))
const paragraphs = computed(() =>
  project.value ? l(project.value.description).split(/\n\s*\n/) : [],
)

usePageTitle(() => (project.value ? l(project.value.title) : t('notFound.title')))
</script>

<template>
  <article v-if="project">
    <RouterLink to="/projects" class="back">← {{ t('projects.back') }}</RouterLink>
    <h1>{{ l(project.title) }}</h1>
    <p class="muted">{{ project.year }}</p>

    <p v-for="(paragraph, i) in paragraphs" :key="i">{{ paragraph }}</p>

    <section>
      <h2>{{ t('projects.technologies') }}</h2>
      <ul class="tags">
        <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
      </ul>
    </section>

    <section v-if="project.links?.length">
      <h2>{{ t('projects.links') }}</h2>
      <ul>
        <li v-for="link in project.links" :key="link.url">
          <a :href="link.url" target="_blank" rel="noopener">{{ link.label }}</a>
        </li>
      </ul>
    </section>
  </article>

  <NotFoundView v-else />
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 1rem;
}

section {
  margin-top: 2rem;
}
</style>
