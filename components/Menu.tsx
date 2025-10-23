
import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../constants';
import { Category } from '../types';
import ProductCard from './ProductCard';
import { MilkTeaIcon, FruitTeaIcon, ToppingsIcon, CombosIcon, OffersIcon } from './Icons';

const categoryIcons: Record<Category, React.ReactNode> = {
    [Category.MilkTea]: <MilkTeaIcon className="w-5 h-5" />,
    [Category.FruitTea]: <FruitTeaIcon className="w-5 h-5" />,
    [Category.Toppings]: <ToppingsIcon className="w-5 h-5" />,
    [Category.Combos]: <CombosIcon className="w-5 h-5" />,
    [Category.SpecialOffers]: <OffersIcon className="w-5 h-5" />,
};

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.MilkTea);

  const filteredProducts = PRODUCTS.filter(
    (product) => product.category === activeCategory
  );

  return (
    <div className="px-2">
      <nav className="flex space-x-2 p-2 overflow-x-auto bg-gray-900/50 rounded-full mb-6 sticky top-[120px] z-10 backdrop-blur-sm">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
              activeCategory === category
                ? 'bg-yellow-400 text-black'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            {categoryIcons[category]}
            {category}
          </button>
        ))}
      </nav>
      <div className="grid grid-cols-1 gap-4 px-2">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Menu;
