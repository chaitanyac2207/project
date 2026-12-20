import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, LogOut, Package, ShieldCheck, MessageSquare, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const { logout, user } = useAuth();
  const { cart } = useCart();
  const location = useLocation();
  
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 text-2xl font-black text-blue-600 hover:text-blue-700 transition-colors">
                <ShieldCheck className="w-8 h-8" />
                SafeShop
              </Link>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-gray-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
                <LayoutDashboard className="w-5 h-5"/> Dashboard
              </Link>
              <Link to="/history" className="text-gray-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
                <Package className="w-5 h-5"/> Orders
              </Link>
              <Link to="/support" className="text-gray-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
                <MessageSquare className="w-5 h-5"/> Support
              </Link>
              <Link to="/cart" className="relative text-gray-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
                <ShoppingCart className="w-5 h-5"/> Cart
                {cartItemCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </Link>
              
              <div className="h-6 w-px bg-gray-200 mx-2"></div>
              
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                  {user?.name || 'User'}
                </span>
                <button 
                  onClick={logout} 
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5"/>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 max-w-7xl w-full mx-auto py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Layout;
