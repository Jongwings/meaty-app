
import React from 'react';
import { useState } from 'react';
import type { Product } from '../types';
import { useShopContext } from '../context/ShopContext';
import { getRecipeSuggestion } from '../services/geminiService';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useShopContext();
  const [recipe, setRecipe] = useState<string | null>(null);
  const [isLoadingRecipe, setIsLoadingRecipe] = useState(false);

  const handleGetRecipe = async () => {
    if (recipe) { // Toggle visibility
        setRecipe(null);
        return;
    }
    setIsLoadingRecipe(true);
    const suggestion = await getRecipeSuggestion(product.name);
    setRecipe(suggestion);
    setIsLoadingRecipe(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:-translate-y-1">
      <img className="w-full h-48 object-cover" src={product.imageUrl} alt={product.name} />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-sm text-gray-600 mt-1">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-xl font-bold text-red-600">₹{product.price}</p>
          <p className="text-sm text-gray-500">{product.weight}</p>
        </div>
        <div className="mt-4 flex flex-col space-y-2">
            <button
            onClick={() => addToCart(product)}
            className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors duration-300 font-semibold"
            >
            Add to Cart
            </button>
            <button
                onClick={handleGetRecipe}
                className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors duration-300 font-semibold flex items-center justify-center"
            >
                {isLoadingRecipe ? (
                    <svg className="animate-spin h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : recipe ? 'Hide Recipe' : '✨ AI Recipe'}
            </button>
        </div>
        {recipe && (
             <div className="mt-4 p-4 bg-gray-50 rounded-lg border prose prose-sm max-w-none">
                {recipe.split('\n').map((line, index) => {
                    if (line.startsWith('### ')) {
                        return <h3 key={index} className="text-lg font-bold text-red-700 mt-2">{line.substring(4)}</h3>;
                    }
                    if (line.startsWith('- ')) {
                        return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
                    }
                    return <p key={index}>{line}</p>;
                })}
            </div>
        )}
      </div>
    </div>
  );
};
