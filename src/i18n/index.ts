import { createI18n } from 'vue-i18n'
import en from './en.json'
import ms from './ms.json'

const savedLocale = localStorage.getItem('locale') ?? 'en'

export const i18n = createI18n({
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: { en, ms },
})
