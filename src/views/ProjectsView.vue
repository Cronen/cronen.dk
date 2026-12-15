<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { projects } from '@/data/projects'
import { useLocalized } from '@/composables/useLocalized'

const { t } = useI18n()
const { l } = useLocalized()

const sorted = [...projects].sort((a, b) => b.year - a.year)
</script>

<template>
  <section>
    <h1>{{ t('projects.title') }}</h1>
    <p class="lead">{{ t('projects.intro') }}</p>

    <p v-if="sorted.length === 0" class="muted">{{ t('projects.empty') }}</p>

    <ul v-else class="project-list">
      <li v-for="project in sorted" :key="project.slug" class="card">
        <h2>
          <RouterLink :to="{ name: 'project', params: { slug: project.slug } }">
            {{ l(project.title) }}
          </RouterLink>
        </h2>
        <p class="muted">{{ project.year }}</p>
        <p>{{ l(project.summary) }}</p>
        <ul class="tags">
          <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
        </ul>
        <RouterLink :to="{ name: 'project', params: { slug: project.slug } }">
          {{ t('projects.readMore') }} →
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.project-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-top: 2rem;
}

.card h2 {
  font-size: 1.25rem;
  margin: 0;
}
</style>
