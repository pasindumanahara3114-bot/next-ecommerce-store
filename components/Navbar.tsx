'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 py-5 px-8 flex justify-between items-center sticky top-0 z-50">
      <Link href="/" className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-2 group transition-all">
        <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-200">
          <span className="text-white text-xl">S</span>
        </div>
        MyStore
      </Link>
      
      <div className="flex items-center space-x-10">
        <Link href="/" className="text-slate-500 hover:text-indigo-600 transition font-bold text-sm uppercase tracking-widest">
          Home
        </Link>
        
        {/* Admin Link */}
        <Link 
          href="/admin" 
          className="text-slate-500 hover:text-indigo-600 transition font-bold text-sm uppercase tracking-widest flex items-center gap-2"
        >
          Admin Panel
        </Link>

        <Link 
          href="/cart" 
          className="bg-slate-900 text-white px-7 py-3 rounded-2xl hover:bg-indigo-600 transition flex items-center shadow-xl shadow-slate-200 font-black text-sm active:scale-95 gap-3"
        >
          <span className="uppercase tracking-widest">Cart</span>
          <span className="bg-indigo-500 text-white rounded-lg px-2 py-0.5 text-xs">
            {cartCount}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
