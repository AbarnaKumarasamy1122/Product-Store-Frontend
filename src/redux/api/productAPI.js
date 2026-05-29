import api from "./apiConfig";

// Create a new product
export const createProductAPI = async (productData) => {
  const response = await api.post("/products", productData);
  return response.data;
};

// Get all products with optional filters and pagination
export const getAllProductsAPI = async (params = {}) => {
  const response = await api.get("/products", { params });
  return response.data;
};

// Get single product by ID
export const getProductByIdAPI = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Update a product
export const updateProductAPI = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

// Delete a product
export const deleteProductAPI = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
