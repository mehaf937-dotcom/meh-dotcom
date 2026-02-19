
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';

const Home: React.FC = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <h1 className="text-5xl md:text-8xl font-extrabold text-white tracking-tighter mb-6 leading-none">
            UNCOMPROMISED<br />
            <span className="text-gray-300">MODERN LUXURY.</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 font-light">
            Curated essentials for the modern lifestyle. Design meets functionality in every piece we offer.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/products">
              <Button size="lg" className="px-10 rounded-full h-16 text-lg">
                Shop Collection
              </Button>
            </Link>
            <Link to="/products?category=Fashion">
              <Button variant="secondary" size="lg" className="px-10 rounded-full h-16 text-lg bg-white/20 backdrop-blur-md border-transparent text-white hover:bg-white/30">
                Explore Fashion
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Items</h2>
            <p className="text-gray-500 max-w-lg">Handpicked by our stylists. These are the pieces everyone is talking about this season.</p>
          </div>
          <Link to="/products" className="hidden md:flex items-center text-black font-bold group">
            View All <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Explore by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/products?category=Electronics" className="group relative h-96 overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800" alt="Electronics" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <h3 className="text-white text-3xl font-bold">Electronics</h3>
              </div>
            </Link>
            <Link to="/products?category=Fashion" className="group relative h-96 overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&q=80&w=800" alt="Fashion" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <h3 className="text-white text-3xl font-bold">Fashion</h3>
              </div>
            </Link>
            <div className="grid grid-rows-2 gap-6 h-96">
              <Link to="/products?category=Home" className="group relative overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800" alt="Home" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <h3 className="text-white text-2xl font-bold">Home</h3>
                </div>
              </Link>
              <Link to="/products?category=Accessories" className="group relative overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800" alt="Accessories" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <h3 className="text-white text-2xl font-bold">Accessories</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-y border-gray-100 py-16">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Truck className="w-8 h-8 text-black" />
            </div>
            <h4 className="font-bold text-lg mb-2">Global Shipping</h4>
            <p className="text-gray-500 text-sm">Fast & secure worldwide delivery straight to your doorstep.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8 text-black" />
            </div>
            <h4 className="font-bold text-lg mb-2">Secure Payments</h4>
            <p className="text-gray-500 text-sm">Your data is safe with our advanced 256-bit SSL encryption.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <RotateCcw className="w-8 h-8 text-black" />
            </div>
            <h4 className="font-bold text-lg mb-2">Easy Returns</h4>
            <p className="text-gray-500 text-sm">Not satisfied? Return any item within 30 days for a full refund.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-black" />
            </div>
            <h4 className="font-bold text-lg mb-2">24/7 Support</h4>
            <p className="text-gray-500 text-sm">Our premium support team is here for you day or night.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
