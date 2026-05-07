'use client';

import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-[2.5rem] p-4 border border-slate-200/50 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 flex flex-col h-full hover:-translate-y-2">
      <div className="relative h-72 w-full overflow-hidden rounded-[2rem] bg-slate-100">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm">
          <span className="text-xl font-black text-slate-900">${product.price.toFixed(2)}</span>
        </div>
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white font-black text-lg px-6 py-3 bg-rose-600 rounded-2xl shadow-lg">Sold Out</span>
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-2xl font-black text-slate-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {product.name}
        </h2>
        <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed font-medium">
          {product.description}
        </p>
        
        <div className="mt-auto flex gap-3">
          <button 
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
            className={`flex-1 py-4 rounded-2xl font-bold transition shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
              product.stock > 0 
                ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-200' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;