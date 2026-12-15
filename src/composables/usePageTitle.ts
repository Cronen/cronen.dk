import { watchEffect, type MaybeRefOrGetter, toValue } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * Sets the browser tab title to "<title> | cronen.dk" and keeps it updated,
 * e.g. when the language changes. An undefined title leaves the tab title alone.
 */
export function usePageTitle(title: MaybeRefOrGetter<string | undefined>) {
  const { t } = useI18n()
  watchEffect(() => {
    const value = toValue(title)
    if (value) document.title = `${value} | ${t('site.name')}`
  })
}
