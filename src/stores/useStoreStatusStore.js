import { create } from 'zustand'

export const useStoreStatusStore = create((set) => ({
  blockedState: null,

  setBlocked: (payload) =>
    set({
      blockedState: payload,
    }),

  clearBlocked: () =>
    set({
      blockedState: null,
    }),
}))
