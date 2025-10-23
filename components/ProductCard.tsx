
import React from 'react';
import type { Product } from '../types';
import { SugarIcon, IceIcon, CartIcon } from './Icons';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-gray-900 rounded-2xl p-4 flex items-center gap-4 border border-gray-800 transform hover:scale-[1.02] transition-transform duration-300 shadow-lg">
      <img
        src={product.image}
        alt={product.name}
        className="w-24 h-24 rounded-full object-cover border-4 border-yellow-400"
      />
      <div className="flex-1">
        <h3 className="text-lg font-bold text-yellow-400">{product.name}</h3>
        <p className="text-xs text-gray-300 mt-1 mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <div className="flex items-center gap-1">
                <SugarIcon className="w-4 h-4" />
                <span>100%</span>
            </div>
            <div className="flex items-center gap-1">
                <IceIcon className="w-4 h-4" />
                <span>Normal</span>
            </div>
          </div>
          <p className="text-lg font-black text-white">{product.price}</p>
        </div>
        <button className="w-full mt-3 bg-yellow-400 text-black font-bold py-2 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-yellow-300 active:scale-95 transition-all duration-200 group">
          <div className="transition-transform duration-300 group-hover:animate-bounce">
            <CartIcon className="w-5 h-5" />
          </div>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
