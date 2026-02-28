/**
 * Custom hook for managing category form state and validation
 */

import { useState } from "react";
import { AddCategory } from "../types";

interface UseCategoryFormProps {
  category: string;
  existingCategories: string[];
  onSubmit: (data: AddCategory) => Promise<void>;
}

export function useCategoryForm({ category = "", existingCategories, onSubmit }: UseCategoryFormProps) {
  const [formData, setFormData] = useState<AddCategory>({
    category,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AddCategory, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof AddCategory, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

const validateForm = (): boolean => {
  const newErrors: Partial<Record<keyof AddCategory, string>> = {};

  const trimmedCategory = formData.category.trim();

  if (!trimmedCategory) {
    newErrors.category = "Category is required";
  } else if (
    existingCategories.some(
      (cat) => cat.toLowerCase() === trimmedCategory.toLowerCase()
    )
  ) {
    newErrors.category = "Category already exists";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await onSubmit(formData);

      // Reset form after successful submission
      setFormData({ category: "" });
      setErrors({});
    } catch (error) {
      console.error("Category submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ category });
    setErrors({});
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  };
}