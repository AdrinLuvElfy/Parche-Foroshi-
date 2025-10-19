
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product, CartItem } from '../types';

interface Store {
  products: Product[];
  categories: string[];
  cart: CartItem[];
  selectedCategory: string;
  setProducts: (products: Product[]) => void;
  setCategories: (categories: string[]) => void;
  addCategory: (name: string) => void;
  renameCategory: (oldName: string, newName: string) => void;
  deleteCategory: (name: string) => void;
  setSelectedCategory: (category: string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
}

export const useStore = create<Store>()(persist((set, get) => ({
  products: [],
  categories: ['همه', 'ژاکارد', 'کرپ', 'مرلین', 'ساده جات', 'کت دامنی', 'لمه', 'ته قواره'],
  cart: [],
  selectedCategory: 'همه',
  
  setProducts: (products) => set({ products }),
  
  setCategories: (categories) => set({ categories }),

  addCategory: (name) => set((state) => {
    const trimmed = name.trim();
    if (!trimmed || state.categories.includes(trimmed)) return {};
    return { categories: [...state.categories, trimmed] };
  }),

  renameCategory: (oldName, newName) => set((state) => {
    const trimmed = newName.trim();
    if (!trimmed || oldName === 'همه') return {};
    const duplicate = state.categories.some((c) => c === trimmed);
    if (duplicate) return {};
    const updatedCategories = state.categories.map((c) => (c === oldName ? trimmed : c));
    const updatedProducts = state.products.map((p) =>
      p.category === oldName ? { ...p, category: trimmed } : p
    );
    return { categories: updatedCategories, products: updatedProducts };
  }),

  deleteCategory: (name) => set((state) => {
    if (name === 'همه') return {};
    const updatedCategories = state.categories.filter((c) => c !== name);
    // انتخاب یک دسته جایگزین واقعی اگر موجود است، وگرنه 'همه'
    const fallback = updatedCategories.find((c) => c !== 'همه') || 'همه';
    const updatedProducts = state.products.map((p) =>
      p.category === name ? { ...p, category: fallback } : p
    );
    // اگر دسته انتخاب‌شده حذف شد، روی fallback ست کنیم
    const nextSelected = state.selectedCategory === name ? fallback : state.selectedCategory;
    return { categories: updatedCategories, products: updatedProducts, selectedCategory: nextSelected };
  }),
  
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  
  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find(item => item.product.id === product.id);
    if (existingItem) {
      return {
        cart: state.cart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
    }
    return { cart: [...state.cart, { product, quantity: 1 }] };
  }),
  
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.product.id !== productId)
  })),
  
  updateQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    )
  })),
  
  clearCart: () => set({ cart: [] }),
  
  getCartTotal: () => {
    const { cart } = get();
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  },
  
  getCartItemsCount: () => {
    const { cart } = get();
    return cart.reduce((count, item) => count + item.quantity, 0);
  }
}), {
  name: 'parch-lohrasab-store',
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({
    products: state.products,
    categories: state.categories,
    cart: state.cart,
    selectedCategory: state.selectedCategory
  })
}));
