import api from "../axios";

// The product list is shared by Home, Store and Product pages. Keep one copy
// for a minute so moving between pages does not refetch it every time.
const CACHE_MS = 60 * 1000;
let productsCache = null; // { promise, time }

export const getProducts = ({ fresh = false } = {}) => {
  const isValid = productsCache && Date.now() - productsCache.time < CACHE_MS;

  if (fresh || !isValid) {
    const promise = api.get("/product/fetch").then((response) => response.data);
    productsCache = { promise, time: Date.now() };
    // A failed request must not stay cached.
    promise.catch(() => {
      if (productsCache?.promise === promise) productsCache = null;
    });
  }

  return productsCache.promise;
};

const clearProductsCache = () => {
  productsCache = null;
};

// Get single product by ID
export const getProductById = async (id) => {
  const response = await api.get(`/product/fetch/${id}`);
  return response.data;
};

// Add new product
export const addProduct = async (formData) => {
  const response = await api.post("/product/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  clearProductsCache();
  return response.data;
};

// Update product
export const updateProduct = async (id, formData) => {
  const response = await api.put(`/product/edit/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  clearProductsCache();
  return response.data;
};

// Delete product
export const deleteProduct = async (id) => {
  const response = await api.delete(`/product/delete/${id}`);
  clearProductsCache();
  return response.data;
};
