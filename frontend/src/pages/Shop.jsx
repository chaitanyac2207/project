import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Plus, Minus, ShoppingCart, Search, X, Star } from 'lucide-react';

const ProductModal = ({ product, onClose }) => {
  if (!product) return null;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        <div className="md:w-1/2 bg-gray-100 relative">
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover min-h-[300px]" />
          <button onClick={onClose} className="absolute top-4 left-4 bg-white/50 backdrop-blur p-2 rounded-full hover:bg-white md:hidden">
            <X className="w-5 h-5 text-gray-800" />
          </button>
        </div>
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col relative overflow-y-auto">
          <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-800 hidden md:block transition-colors">
            <X className="w-6 h-6" />
          </button>
          
          <div className="mb-2 text-sm font-bold tracking-wider text-blue-600 uppercase">{product.category}</div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{product.name}</h2>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating || 4.5) ? 'fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="text-gray-500 font-medium">{product.rating || 4.5} Rating</span>
          </div>

          <div className="text-3xl font-black text-gray-900 mb-6">${product.price.toFixed(2)}</div>
          
          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description || "Premium quality product designed for excellence and durability. Perfect for your everyday needs with top-tier performance and stylish aesthetics."}
          </p>

          <div className="mt-auto">
            <div className="flex items-center gap-4 mb-4">
              <span className="font-semibold text-gray-700">Quantity</span>
              <div className="flex items-center justify-between bg-gray-50 rounded-xl p-1 border border-gray-200 w-32">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-gray-600 hover:text-blue-600">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-gray-800">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 text-gray-600 hover:text-blue-600">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <button 
              onClick={() => {
                addToCart(product, quantity);
                toast.success(`${quantity}x ${product.name} added!`, { icon: 'dY>' });
                onClose();
              }}
              className="w-full bg-blue-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <ShoppingCart className="w-6 h-6" /> Add to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProductCard = ({ product, onClick }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, shadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden flex flex-col group cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="relative overflow-hidden">
        <img 
          src={product.image_url} 
          alt={product.name} 
          className="w-full h-56 object-cover transform transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm text-sm font-bold text-blue-600">
          ${product.price.toFixed(2)}
        </div>
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-gray-900/80 backdrop-blur text-white px-2 py-1 rounded-full text-xs font-semibold">
          <Star className="w-3 h-3 fill-current text-yellow-400" /> {product.rating || 4.5}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <p className="text-sm font-semibold tracking-wide text-blue-500 mb-1 uppercase">{product.category}</p>
        <h2 className="text-lg font-bold text-gray-800 flex-1">{product.name}</h2>
        
        <div className="mt-4 space-y-3" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-1 border border-gray-200">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 text-gray-600 hover:text-blue-600 rounded-md transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-semibold text-gray-700 w-8 text-center">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 text-gray-600 hover:text-blue-600 rounded-md transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <button 
            onClick={() => {
              addToCart(product, quantity);
              toast.success(`${quantity}x ${product.name} added!`, { icon: 'dY>' });
              setQuantity(1);
            }}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition-all"
          >
            <ShoppingCart className="w-5 h-5" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category))].sort();

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || (p.description && p.description.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
      <AnimatePresence>
        {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Catalog</h1>
          <p className="text-gray-500 mt-2 text-lg">Find what you need. Secure checkout powered by AI.</p>
        </div>
        
        <div className="flex-1 max-w-md relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-0 transition-colors font-medium"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex overflow-x-auto pb-4 mb-6 gap-2 hide-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full font-bold text-sm transition-all ${
              category === cat 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-700">No products found</h3>
          <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
          <button onClick={() => {setSearch(''); setCategory('All');}} className="mt-6 text-blue-600 font-semibold hover:underline">
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} onClick={setSelectedProduct} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default Shop;
