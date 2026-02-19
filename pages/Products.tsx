
import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { products } from '../data/products';
import { Category } from '../types';
import ProductCard from '../components/ProductCard';

const Products: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = (queryParams.get('category') as Category) || 'All';
  const initialSearch = queryParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<Category>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('featured');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory((queryParams.get('category') as Category) || 'All');
    setSearchQuery(queryParams.get('search') || '');
  }, [location.search]);

  const categories: Category[] = ['All', 'Electronics', 'Fashion', 'Home', 'Accessories'];

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case 'price-low':
        return [...result].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...result].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...result].sort((a, b) => b.rating - a.rating);
      default:
        return result;
    }
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            {selectedCategory === 'All' ? 'Shop All Products' : selectedCategory}
          </h1>
          <p className="text-gray-500">
            Showing {filteredProducts.length} results
            {searchQuery && <span> for "<span className="font-bold text-black">{searchQuery}</span>"</span>}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative group">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-4 pr-10 py-2.5 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-black cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden flex items-center space-x-2 bg-black text-white px-4 py-2.5 rounded-lg"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="flex gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-28 space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Categories</h3>
              <div className="space-y-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedCategory === cat 
                      ? 'bg-black text-white font-semibold' 
                      : 'text-gray-500 hover:bg-gray-100 hover:text-black'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Price Range</h3>
              <div className="space-y-4">
                <input type="range" className="w-full accent-black" />
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase">
                  <span>$0</span>
                  <span>$1000+</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-black rounded-2xl text-white">
              <h4 className="font-bold mb-2">Need Help?</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">Our product specialists are available to help you find exactly what you need.</p>
              <button className="text-xs font-bold underline">Chat with us</button>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <div className="mb-4 flex justify-center">
                <div className="p-4 bg-white rounded-full shadow-sm">
                  <SlidersHorizontal className="w-8 h-8 text-gray-300" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-gray-500 mb-8">Try adjusting your filters or search query to find what you're looking for.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="text-black font-bold border-b-2 border-black pb-1"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-8">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-bold">Filters</h2>
              <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            
            <div className="space-y-10">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Categories</h3>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setIsSidebarOpen(false); }}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                        selectedCategory === cat 
                        ? 'bg-black text-white border-black' 
                        : 'border-gray-200 text-gray-500'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
