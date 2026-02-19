
import React from 'react';
import { Facebook, Twitter, Instagram, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-xl font-bold tracking-tighter mb-6">LUMINA LUXE</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Elevating your lifestyle with curated, premium essentials. From cutting-edge electronics to timeless fashion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Shop</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">All Products</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Electronics</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Fashion</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Home Decor</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Company</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Sustainability</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Support</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-500 hover:text-black text-sm transition-colors">Track Order</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-xs mb-4 md:mb-0">
            © 2024 Lumina Luxe Inc. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
