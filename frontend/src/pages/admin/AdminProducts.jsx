import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../api/productApi/productApi";

const initialForm = {
  name: "",
  slug: "",
  price: "",
  weight: "",
  description: "",
  stock: "",
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const fetchProducts = async () => {
    try {
      const response = await getProducts({ fresh: true });
      setProducts(response.products || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const selectedFile = files[0];

      if (selectedFile) {
        setImage(selectedFile);
        setImagePreview(URL.createObjectURL(selectedFile));
      }

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "name" && {
        slug: value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      }),
    }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      slug: "",
      price: "",
      weight: "",
      stock: "",
      description: "",
    });

    setImage(null);
    setImagePreview("");
    setEditingId(null);

    document.getElementById("product-image").value = "";
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      slug: product.slug,
      price: product.price,
      weight: product.weight,
      description: product.description,
      stock: product.stock,
    });
    setImage(null);

    document.getElementById("product-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editingId && !image) {
      toast.error("Please select a product image.");
      return;
    }

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (image) {
      formData.append("image", image);
    }

    try {
      setSaving(true);

      if (editingId) {
        await updateProduct(editingId, formData);
        toast.success("Product updated successfully!");
      } else {
        await addProduct(formData);
        toast.success("Product added successfully!");
      }

      resetForm();
      await fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product._id !== id));
      toast.success("Product deleted successfully!");

      if (editingId === id) resetForm();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete product.");
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="min-h-screen bg-[#F9F4F0] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-[#5A3733] font-heading">
            Products Management
          </h1>
          <p className="mt-2 text-gray-500">
            Add, update and manage your honey products.
          </p>
        </div>

        {/* Add / Edit Form */}
        <div
          id="product-form"
          className="mb-10 rounded-xl bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="font-heading mb-6 text-xl font-semibold text-[#5A3733]">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                label="Product Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Sidr Honey"
              />

              <FormField
                label="Slug"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="e.g. sidr-honey"
              />

              <FormField
                label="Price (Rs.)"
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="2500"
              />

              <FormField
                label="Weight"
                name="weight"
                value={form.weight}
                onChange={handleChange}
                placeholder="500g"
              />

              <FormField
                label="Stock"
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                placeholder="20"
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Image {editingId && "(Optional)"}
                </label>
                <input
                  id="product-image"
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2"
                />

                {imagePreview && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-500 mb-2">Image Preview</p>

                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="w-32 h-32 object-cover rounded-lg border"
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                placeholder="Write product description..."
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#EB6D2F]"
                required
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="font-heading cursor-pointer rounded-lg bg-[#C2501A] px-6 py-3 font-medium text-white transition hover:bg-[#d95d25] disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Product"
                    : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="cursor-pointer rounded-lg border border-gray-300 px-6 py-3 text-gray-700"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Products List */}
        <div className="rounded-xl bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-xl font-semibold text-[#5A3733]">
                All Products
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {products.length} products in your store
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-[#EB6D2F]"
            />
          </div>

          {loading ? (
            <p className="py-10 text-center text-gray-500">
              Loading products...
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="py-10 text-center text-gray-500">
              No products found.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="flex flex-col gap-4 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 rounded-lg bg-gray-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#5A3733] font-heading">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {product.weight} · {product.slug}
                    </p>
                    <p className="mt-1 font-medium text-[#B84A14]">
                      Rs. {Number(product.price).toLocaleString("en-PK")}
                    </p>
                    <p className="text-sm text-gray-500">
                      Stock: {product.stock}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(product)}
                      className="cursor-pointer rounded-lg border border-[#EB6D2F] px-4 py-2 text-sm font-medium text-[#B84A14] hover:bg-orange-50"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(product._id)}
                      className="cursor-pointer rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const FormField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) => (
  <div>
    <label className="mb-2 block text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required
      min={type === "number" ? "0" : undefined}
      step={name === "price" ? "0.01" : name === "stock" ? "1" : undefined}
      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#EB6D2F]"
    />
  </div>
);

export default AdminProducts;
