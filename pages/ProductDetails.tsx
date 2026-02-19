
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ChevronRight, ShoppingBag, Heart, Shield, Truck, RefreshCcw } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
        <Link to="/products" className="text-black underline font-bold">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-10">
        <Link to="/" className="hover:text-black">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-black">Shop</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Image Gallery (Simple) */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map((i) => (
              <div key={i} className="aspect-square bg-gray-100 rounded-xl overflow-hidden cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
                <img src={product.image} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-bold uppercase tracking-widest block mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-6 tracking-tight">
              {product.name}
            </h1>
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center bg-yellow-400/10 px-2 py-1 rounded">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="ml-1.5 text-sm font-bold text-yellow-700">{product.rating}</span>
              </div>
              <span className="text-gray-400 text-sm font-medium">{product.reviews} Global Reviews</span>
              <span className="h-4 w-px bg-gray-200"></span>
              <span className="text-green-600 text-sm font-bold">In Stock ({product.stock})</span>
            </div>
            <p className="text-3xl font-bold text-black mb-8">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {product.description}
            </p>
          </div>

          {/* Add to Cart Actions */}
          <div className="space-y-6 pt-8 border-t border-gray-100">
            <div className="flex items-center space-x-6">
              <div className="flex items-center bg-gray-100 p-1 rounded-xl">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:text-black text-gray-500"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center font-bold text-lg hover:text-black text-gray-500"
                >
                  +
                </button>
              </div>
              <Button 
                onClick={() => addToCart(product)}
                size="lg" 
                className="flex-1 rounded-xl py-4"
              >
                <ShoppingBag className="w-5 h-5 mr-3" />
                Add to Bag
              </Button>
              <button className="p-4 border-2 border-gray-100 rounded-xl hover:border-black transition-colors">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <div className="flex items-start space-x-3">
                <Truck className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <h4 className="text-sm font-bold">Free Shipping</h4>
                  <p className="text-xs text-gray-400">On all orders over $150</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <RefreshCcw className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <h4 className="text-sm font-bold">Easy Returns</h4>
                  <p className="text-xs text-gray-400">30-day money back guarantee</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <h4 className="text-sm font-bold">2-Year Warranty</h4>
                  <p className="text-xs text-gray-400">Full parts and labor coverage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products (Dummy) */}
      <div className="mt-32">
        <h2 className="text-3xl font-bold mb-12">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter(p => p.id !== product.id).slice(0, 4).map(p => (
            <div key={p.id} className="relative group">
              <Link to={`/products/${p.id}`}>
                <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <h3 className="font-bold mb-1">{p.name}</h3>
                <p className="text-gray-500 font-medium">${p.price}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
