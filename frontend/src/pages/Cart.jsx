import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100 mt-12"
      >
        <div className="mx-auto w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-12 h-12 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added any items to your cart yet. Browse our catalog to find what you need.</p>
        <button 
          onClick={() => navigate('/')} 
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
        >
          Start Shopping <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
        <ShoppingCart className="w-8 h-8 text-blue-600" />
        Shopping Cart
      </h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="divide-y divide-gray-100">
          {cart.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              key={item.product_id} 
              className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Quantity: <span className="font-semibold text-gray-700">{item.quantity}</span></p>
              </div>
              <div className="text-right mr-6">
                <p className="text-lg font-bold text-blue-600">${(item.price * item.quantity).toFixed(2)}</p>
                <p className="text-xs text-gray-400 mt-1">${item.price.toFixed(2)} each</p>
              </div>
              <button 
                onClick={() => removeFromCart(item.product_id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                title="Remove item"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="bg-gray-50 p-6 border-t border-gray-100 flex justify-between items-center">
          <span className="text-xl font-bold text-gray-800">Total</span>
          <span className="text-3xl font-black text-blue-600">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-xl font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          Continue Shopping
        </button>
        <button 
          onClick={() => navigate('/checkout')}
          className="px-8 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95 flex items-center gap-2"
        >
          Proceed to Checkout <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};

export default Cart;
