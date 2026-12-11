import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const MAX_QUANTITY = 5;

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (watch, quantity = 1) => {
        const safeQty = Math.max(1, Math.min(quantity, MAX_QUANTITY));
        set((state) => {
          const existing = state.items.find((item) => item.id === watch.id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === watch.id
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + safeQty, MAX_QUANTITY),
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: watch.id,
                slug: watch.slug,
                name: watch.name,
                collection: watch.collectionName,
                reference: watch.reference,
                price: watch.price,
                material: watch.material,
                movement: watch.movement,
                diameter: watch.diameter,
                image: watch.image,
                quantity: safeQty,
              },
            ],
          };
        });
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        const bounded = Math.min(quantity, MAX_QUANTITY);
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: bounded } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

      getTotal: () => {
        // Insured white-glove courier delivery is complimentary on all Maison acquisitions
        return get().getSubtotal();
      },
    }),
    {
      name: 'valencourt-luxury-cart-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
