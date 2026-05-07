import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

async function getProducts() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${baseUrl}/api/products`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error(err);
    return [];
  }
}


export default async function Home() {
  const products: Product[] = await getProducts();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-[#0f172a] text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-rose-500/20" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-rose-500 rounded-full blur-[120px] opacity-20 animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8">
              CURATED <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-rose-400">EXCELLENCE.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
              Experience the pinnacle of design and performance. Our exclusive collection 
              brings together the world's most innovative products.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-bold transition shadow-xl shadow-indigo-500/20 active:scale-95">
                Explore Collection
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold transition active:scale-95">
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Featured Products</h2>
            <p className="text-slate-500 mt-2 font-medium">Handpicked selections for your lifestyle</p>
          </div>
          <div className="flex bg-slate-200/50 p-1 rounded-full border border-slate-200">
            <button className="px-6 py-2 bg-white rounded-full text-sm font-bold shadow-sm">All Items</button>
            <button className="px-6 py-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition">Trending</button>
            <button className="px-6 py-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition">Latest</button>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-200">
            <p className="text-xl font-bold text-slate-400">Initializing your premium store...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Trust Section */}
      <section className="bg-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900">Verified Quality</h3>
              <p className="text-slate-500 font-medium">Every product is tested for durability and performance.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900">Fast Shipping</h3>
              <p className="text-slate-500 font-medium">Delivered to your doorstep in 2-5 business days.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h3 className="text-xl font-black text-slate-900">Secure Payments</h3>
              <p className="text-slate-500 font-medium">Bank-grade encryption for all your transactions.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}