"use client";

import { useEffect, useState } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("/api/product");
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <ul className="space-y-2">
        {products.map((p) => (
          <li
            key={p._id}
            className="p-4 border rounded-lg shadow-sm bg-white flex justify-between"
          >
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-gray-600">${p.price}</p>
              <p className="text-sm text-gray-500">{p.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
