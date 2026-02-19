
import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import Button from './Button';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-2xl border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Image Wrapper */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        
        {/* Badges/Actions */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-black text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {product.category}
          </span>
        </div>
        <button className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg hover:text-red-500">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/products/${product.id}`} className="block">
            <h3 className="text-gray-900 font-semibold text-lg line-clamp-1 hover:text-gray-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="font-bold text-black text-lg">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center space-x-1 mb-4">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-medium text-gray-900">{product.rating}</span>
          <span className="text-sm text-gray-400">({product.reviews})</span>
        </div>

        <Button
          onClick={() => addToCart(product)}
          variant="primary"
          fullWidth
          size="sm"
          className="rounded-xl group"
        >
          <ShoppingBag className="w-4 h-4 mr-2 group-hover:-translate-y-0.5 transition-transform" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
