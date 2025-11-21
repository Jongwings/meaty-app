
import React from 'react';
import { useShopContext } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

interface ProductListPageProps {
  categoryId: number;
  onReturnToHome: () => void;
}

export const ProductListPage: React.FC<ProductListPageProps> = ({ categoryId, onReturnToHome }) => {
  const { products, categories } = useShopContext();

  const selectedCategory = categories.find(c => c.id === categoryId);
  const filteredProducts = products.filter(p => p.categoryId === categoryId);

  return (
    <main className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-10">
            <button onClick={onReturnToHome} className="text-red-600 hover:text-red-800 font-semibold flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to Categories
            </button>
        </div>
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
          {selectedCategory ? selectedCategory.name : 'Products'}
        </h1>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products found in this category.</p>
        )}
      </div>
    </main>
  );
};
