
import React from 'react';
import { useShopContext } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

interface HomePageProps {
  onSelectCategory: (categoryId: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectCategory }) => {
  const { products, categories, landingPageContent } = useShopContext();
  const featuredProducts = products.filter(p => landingPageContent.featuredProductIds.includes(p.id));

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-red-700 text-white text-center py-20 px-4" style={{ backgroundImage: `url('https://picsum.photos/seed/meatshop/1600/600')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="bg-black bg-opacity-50 p-10 rounded-xl max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{landingPageContent.heroTitle}</h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">{landingPageContent.heroSubtitle}</p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {categories.map((category) => (
              <div key={category.id} className="text-center group cursor-pointer" onClick={() => onSelectCategory(category.id)}>
                <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg transform transition-transform group-hover:scale-105">
                  <img src={category.imageUrl} alt={category.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-700 group-hover:text-red-600">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
