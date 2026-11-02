import api from "../axios";

export const getProducts = async () => {
  const response = await api.get("/product/fetch");
  return response.data;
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

  return response.data;
};

// Update product
export const updateProduct = async (id, formData) => {
  const response = await api.put(`/product/edit/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// Delete product
export const deleteProduct = async (id) => {
  const response = await api.delete(`/product/delete/${id}`);
  return response.data;
};
