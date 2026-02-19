
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-8">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h1 className="text-4xl font-extrabold mb-4">Your bag is empty</h1>
        <p className="text-gray-500 text-lg mb-12 max-w-md mx-auto">
          Looks like you haven't added anything to your bag yet. Explore our collections and find something you love.
        </p>
        <Link to="/products">
          <Button size="lg" className="rounded-full px-12">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">Shopping Bag ({cartCount})</h1>
        <Link to="/products" className="flex items-center text-gray-500 hover:text-black font-medium transition-colors group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-32 h-32 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <Link to={`/products/${item.id}`} className="text-xl font-bold hover:text-gray-600 transition-colors">
                        {item.name}
                      </Link>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">{item.category}</p>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div className="flex items-center bg-gray-50 p-1 rounded-lg border border-gray-100">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center font-bold hover:text-black text-gray-400"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center font-bold hover:text-black text-gray-400"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <aside className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl sticky top-28">
          <h2 className="text-2xl font-bold mb-8">Order Summary</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span className="font-bold text-black">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Estimated Shipping</span>
              <span className="text-green-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Tax</span>
              <span className="font-bold text-black">$0.00</span>
            </div>
            <div className="h-px bg-gray-100 my-4"></div>
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-4">
            <Button fullWidth size="lg" className="rounded-xl py-4 h-16">
              <CreditCard className="w-5 h-5 mr-3" />
              Checkout Now
            </Button>
            
            <div className="flex items-center justify-center space-x-2 py-4">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Secure 256-bit SSL encrypted checkout</span>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <h4 className="text-sm font-bold mb-4">Add Promo Code</h4>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="PROMO20" 
                className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 text-sm focus:outline-none focus:ring-1 focus:ring-black"
              />
              <Button size="sm" variant="secondary" className="rounded-lg">Apply</Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

// Internal icon import since it's used here specifically
const Shield: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
);

export default Cart;
