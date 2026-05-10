import { create } from "zustand";

const useCartStore = create((set) => ({

    // Day-5 Added: Global cart state
    cartItems: [],

    // Day-5 Added: Add item action
    addItem: (product) =>
        set((state) => {

            const existingItem = state.cartItems.find(
                (item) => item.id === product.id
            );

            // If item already exists increase quantity
            if (existingItem) {

                return {
                    cartItems: state.cartItems.map((item) =>
                        item.id === product.id
                            ? {
                                  ...item,
                                  quantity: item.quantity + 1,
                              }
                            : item
                    ),
                };
            }

            // Add new item
            return {
                cartItems: [
                    ...state.cartItems,
                    {
                        ...product,
                        quantity: 1,
                    },
                ],
            };
        }),

    // Day-5 Added: Remove item action
    removeItem: (id) =>
        set((state) => ({
            cartItems: state.cartItems.filter(
                (item) => item.id !== id
            ),
        })),
}));

export default useCartStore;