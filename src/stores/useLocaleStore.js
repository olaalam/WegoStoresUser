import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function applyDocumentDirection(lang) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
}

export const useLocaleStore = create(
  persist(
    (set) => ({
      lang: 'ar',
      setLang: (lang) => {
        applyDocumentDirection(lang)
        set({ lang })
      },
      toggleLang: () =>
        set((state) => {
          const next = state.lang === 'ar' ? 'en' : 'ar'
          applyDocumentDirection(next)
          return { lang: next }
        }),
    }),
    {
      name: 'wegostores-locale',
      onRehydrateStorage: () => (state) => {
        if (state?.lang) {
          applyDocumentDirection(state.lang)
        }
      },
    },
  ),
)
