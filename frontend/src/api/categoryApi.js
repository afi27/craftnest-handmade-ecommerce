import api from "./axios";

export const getCategories = async () => {
  const response = await api.get("/categories");
  return response.data;
};

export const getCategoryById = async (id) => {
  const response = await api.get(`/categories/${id}`);
  return response.data;
};

export const createCategory = async (categoryData) => {
  const response = await api.post("/categories", categoryData);
  return response.data;
};

export const updateCategory = async (id, categoryData) => {
  const response = await api.put(`/categories/${id}`, categoryData);
  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
};

export const getSubcategories = async () => {
  const response = await api.get("/subcategories");
  return response.data;
};

export const getSubcategoriesByCategory = async (categoryId) => {
  const response = await api.get(`/subcategories/category/${categoryId}`);
  return response.data;
};

export const createSubcategory = async (subcategoryData) => {
  const response = await api.post("/subcategories", subcategoryData);
  return response.data;
};

export const updateSubcategory = async (id, subcategoryData) => {
  const response = await api.put(`/subcategories/${id}`, subcategoryData);
  return response.data;
};

export const deleteSubcategory = async (id) => {
  const response = await api.delete(`/subcategories/${id}`);
  return response.data;
};