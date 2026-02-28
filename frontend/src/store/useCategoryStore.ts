import { create } from "zustand";
import { addCategory, fetchCategories } from "../services/api";
import { AddCategory } from "../types";

export interface Category {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

interface CategoryStore {
  categories: Category[];
  isLoading: boolean;
  error: string | null;

  fetchAllCategories: () => Promise<void>;
  addCategory: (data: AddCategory) => Promise<void>;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchAllCategories: async () => {
    try {
      set({ isLoading: true, error: null });

      const response = await fetchCategories();

      set({ categories: response, isLoading: false });
    } catch (err) {
      set({ error: "Failed to fetch categories", isLoading: false });
    }
  },

  addCategory: async (data: AddCategory) => {
    try {
      set({ isLoading: true, error: null });

      const newCategory = await addCategory(data);

      set((state) => ({
        categories: [...state.categories, newCategory],
        isLoading: false,
      }));
    } catch (err) {
      set({ error: "Failed to add category", isLoading: false });
    }
  },
}));