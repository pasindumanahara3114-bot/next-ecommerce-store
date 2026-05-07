'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-8">
          <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Your cart is empty</h1>
        <p className="text-slate-500 mb-10 max-w-sm mx-auto font-medium">Looks like you haven't added anything to your cart yet. Let's find some amazing products!</p>
        <Link href="/" className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-bold transition shadow-xl shadow-indigo-200 active:scale-95">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
            <p className="text-slate-500 mt-2 font-semibold">Review your items before checkout</p>
          </div>
          <button 
            onClick={clearCart}
            className="text-slate-400 hover:text-rose-600 font-bold transition flex items-center gap-2 px-4 py-2 hover:bg-rose-50 rounded-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            Clear Bag
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item._id} className="bg-white rounded-[2.5rem] p-6 border border-slate-200/50 shadow-sm flex items-center gap-6 group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-[1.5rem] overflow-hidden bg-slate-100 shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-black text-slate-900 mb-1 truncate">{item.name}</h3>
                  <p className="text-slate-400 font-bold text-sm mb-4">Quantity: {item.quantity}</p>
                  <p className="text-2xl font-black text-indigo-600">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                
                <button 
                  onClick={() => removeFromCart(item._id)}
                  className="p-3 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active:scale-90"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 text-white rounded-[2.5rem] p-10 sticky top-32 shadow-2xl shadow-indigo-900/20">
              <h2 className="text-2xl font-black mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Shipping</span>
                  <span className="text-emerald-400">FREE</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
              </div>
              
              <div className="h-px bg-white/10 mb-8" />
              
              <div className="flex justify-between items-end mb-10">
                <span className="text-slate-400 font-bold">Total</span>
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              
              <button 
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-5 rounded-2xl font-black text-lg transition shadow-xl shadow-indigo-600/20 active:scale-95 flex items-center justify-center gap-3"
                onClick={() => alert('Checkout functionality coming soon!')}
              >
                Checkout Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
              
              <p className="text-center text-slate-500 text-xs font-bold mt-6 uppercase tracking-widest">Secure 256-bit SSL encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}