import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en'
import te from './te'

const STORAGE_KEY = 'fittrack-lang'

export const supportedLanguages = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు' },
] as const

export type SupportedLanguage = (typeof supportedLanguages)[number]['code']

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    te: { translation: te },
  },
  lng: (localStorage.getItem(STORAGE_KEY) as SupportedLanguage) || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng)
  document.documentElement.lang = lng
})

document.documentElement.lang = i18n.language

export default i18n
