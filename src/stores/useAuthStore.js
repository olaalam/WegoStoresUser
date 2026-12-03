import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { clearAuthToken, resolveSubdomain, setAuthToken } from '@/lib/tenant'

export const useAuthStore = create(
  persist(
    (set) => ({
      customer: null,
      token: null,

      setAuth: ({ customer, token }) => {
        if (token) {
          setAuthToken(token)
        }
        set({ customer, token })
      },

      logout: () => {
        clearAuthToken()
        set({ customer: null, token: null })
      },
    }),
    {
      name: `wegostores-auth-${resolveSubdomain() || 'default'}`,
    },
  ),
)
