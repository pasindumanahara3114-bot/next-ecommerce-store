'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import Link from 'next/link';

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
        if (res.ok) {
          fetchProducts();
        } else {
          alert("Delete failed");
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSeed = async () => {
    setIsSeeding(true);
    try {
      // We'll call the GET route which has auto-seeding logic
      await fetch('/api/products', { cache: 'no-store' });
      fetchProducts();
      alert("Store seeded with sample products!");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSeeding(false);
    }
  };

  if (loading) return <div className="text-center mt-20 font-bold text-slate-500">Loading Dashboard...</div>;

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 font-medium">Manage your products and inventory</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleSeed}
            disabled={isSeeding}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold transition flex items-center gap-2"
          >
            {isSeeding ? "Seeding..." : "Seed Products"}
          </button>
          <Link 
            href="/admin/add" 
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg shadow-indigo-200"
          >
            + Add Product
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-8 py-4 font-black text-slate-400 uppercase text-xs tracking-widest">Product</th>
              <th className="px-8 py-4 font-black text-slate-400 uppercase text-xs tracking-widest">Price</th>
              <th className="px-8 py-4 font-black text-slate-400 uppercase text-xs tracking-widest">Stock</th>
              <th className="px-8 py-4 font-black text-slate-400 uppercase text-xs tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-slate-50 transition">
                <td className="px-8 py-6 flex items-center gap-4">
                  <img src={product.imageUrl} className="w-12 h-12 rounded-lg object-cover bg-slate-100" alt="" />
                  <div>
                    <p className="font-bold text-slate-900">{product.name}</p>
                    <p className="text-xs text-slate-400 truncate max-w-[200px]">{product.description}</p>
                  </div>
                </td>
                <td className="px-8 py-6 font-bold text-slate-900">${product.price.toFixed(2)}</td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${product.stock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {product.stock} Units
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button 
                    onClick={() => deleteProduct(product._id)}
                    className="text-rose-500 hover:text-rose-700 font-bold text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="py-20 text-center text-slate-400 font-bold">
            No products found. Click "Seed Products" to populate!
          </div>
        )}
      </div>
    </div>
  );
}