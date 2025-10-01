"use client";

import { useEffect, useState } from "react";

type Product = {
  _id?: string;
  name: string;
  description: string;
  price: number;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");

  // Fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/product");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !description || !price) return alert("All fields are required");

    const newProduct = { name, description, price: Number(price) };

    try {
      const res = await fetch("/api/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) throw new Error("Failed to create product");

      const created = await res.json();
      setProducts([...products, created]);

      // Reset form
      setName("");
      setDescription("");
      setPrice("");
    } catch (err) {
      console.error(err);
      alert("Error creating product");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading products...
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">🛒 Product List</h1>

      {/* Create Product Form */}
      <form onSubmit={handleSubmit} className="mb-8 space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : "")}
          className="border p-2 w-full"
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500"
        >
          Add Product
        </button>
      </form>

      {/* Product List */}
      {products.length === 0 ? (
        <p className="text-gray-500">No products available.</p>
      ) : (
        <ul className="space-y-4">
          {products.map((p) => (
            <li
              key={p._id}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-gray-700">${p.price}</p>
              <p className="text-gray-500">{p.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
