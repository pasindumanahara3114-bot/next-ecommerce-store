'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    stock: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock)
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Product added successfully!");
        router.push('/admin');
        router.refresh();
      } else {
        setErrorMessage(data.details || data.error || "Failed to add product.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Network error: Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-16 px-6">
      <Link href="/admin" className="text-indigo-600 font-bold mb-8 inline-block hover:underline">
        ← Back to Dashboard
      </Link>
      
      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl">
        <h1 className="text-3xl font-black text-slate-900 mb-8">Add New Product</h1>
        
        {errorMessage && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl font-bold flex flex-col gap-1">
            <p className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              ERROR: {errorMessage}
            </p>
            {errorMessage.includes("connection") && (
              <p className="text-sm font-medium opacity-80 ml-7">Please ensure your MongoDB service is running.</p>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Product Name</label>
            <input 
              type="text" required
              className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-indigo-600 focus:outline-none transition font-medium"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Description</label>
            <textarea 
              required rows={4}
              className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-indigo-600 focus:outline-none transition font-medium"
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Price ($)</label>
              <input 
                type="number" required step="0.01"
                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-indigo-600 focus:outline-none transition font-bold"
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Stock Quantity</label>
              <input 
                type="number" required
                className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-indigo-600 focus:outline-none transition font-bold"
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Image URL</label>
            <input 
              type="text" required
              placeholder="https://..."
              className="w-full border-2 border-slate-100 p-4 rounded-xl focus:border-indigo-600 focus:outline-none transition font-medium"
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-black text-lg transition shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loading ? "Adding Product..." : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
}