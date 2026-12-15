import { useI18n } from 'vue-i18n'
import type { Locale } from '@/i18n'

/** Text written in both languages, e.g. { da: 'Hej', en: 'Hi' }. */
export type Localized<T = string> = Record<Locale, T>

/** Returns `l()`, which picks the current language's version of a Localized value. */
export function useLocalized() {
  const { locale } = useI18n()
  return {
    l: <T>(value: Localized<T>): T => value[locale.value as Locale] ?? value.en,
    /** Like l(), but also accepts a plain string that is the same in both languages. */
    text: (value: string | Localized): string =>
      typeof value === 'string' ? value : (value[locale.value as Locale] ?? value.en),
  }
}
