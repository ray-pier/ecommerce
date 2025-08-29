import React, { useState, useMemo } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import CategoryFilter from './components/CategoryFilter';
import { products } from './data/products';
import { Product } from './types/Product';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    return uniqueCategories.sort();
  }, []);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleBackToGrid = () => {
    setSelectedProduct(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedProduct(null); // Return to grid when searching
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header onSearch={handleSearch} />
        
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={handleBackToGrid}
          />
        ) : (
          <>
            <Hero />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Nossos Produtos</h2>
                <p className="text-gray-600">Descubra nossa seleção de produtos tecnológicos</p>
              </div>

              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              <ProductGrid
                products={filteredProducts}
                onProductClick={handleProductClick}
              />

              {filteredProducts.length === 0 && searchQuery && (
                <div className="text-center py-12">
                  <div className="text-gray-500 text-lg">
                    Nenhum produto encontrado para "{searchQuery}"
                  </div>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Limpar busca
                  </button>
                </div>
              )}
            </main>
          </>
        )}
      </div>
    </CartProvider>
  );
}

export default App;