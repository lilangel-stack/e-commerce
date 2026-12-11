import { create } from 'zustand';

let toastTimer = null;

export const useUIStore = create((set) => ({
  isCartOpen: false,
  isSearchOpen: false,
  isConciergeOpen: false,
  toast: null,
  cursorLabel: null,

  setCursorLabel: (label) => set({ cursorLabel: label }),

  openCart: () =>
    set({ isCartOpen: true, isSearchOpen: false, isConciergeOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () =>
    set((state) => ({
      isCartOpen: !state.isCartOpen,
      isSearchOpen: false,
      isConciergeOpen: false,
    })),

  openSearch: () =>
    set({ isSearchOpen: true, isCartOpen: false, isConciergeOpen: false }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleSearch: () =>
    set((state) => ({
      isSearchOpen: !state.isSearchOpen,
      isCartOpen: false,
      isConciergeOpen: false,
    })),

  openConcierge: () =>
    set({ isConciergeOpen: true, isCartOpen: false, isSearchOpen: false }),
  closeConcierge: () => set({ isConciergeOpen: false }),

  showToast: (title, subtitle = '', image = null) => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: { id: Date.now(), title, subtitle, image } });
    toastTimer = setTimeout(() => {
      set({ toast: null });
    }, 3800);
  },

  clearToast: () => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: null });
  },
}));
