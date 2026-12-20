import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Pages
import Login from './pages/Login';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminTransactions from './pages/admin/AdminTransactions';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminModel from './pages/admin/AdminModel';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import { Toaster } from 'react-hot-toast';

import Support from './pages/Support';
import AdminSupport from './pages/admin/AdminSupport';

const ProtectedRoute = ({ children, roleRequired }) => {
  const { user, token, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  if (!token) return <Navigate to="/login" replace />;
  
  if (user && roleRequired && user.role !== roleRequired) {
    if (user.role === 'admin') return <Navigate to="/admin" replace />;
    if (user.role === 'customer') return <Navigate to="/" replace />;
    return <div className="p-8 text-red-500">Error: Invalid Role "{user.role}". Please clear your local storage and log in again.</div>;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Toaster 
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#333',
                color: '#fff',
                borderRadius: '10px',
              },
            }}
          />
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Customer Routes */}
            <Route path="/" element={<ProtectedRoute roleRequired="customer"><Layout /></ProtectedRoute>}>
              <Route index element={<Shop />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="history" element={<OrderHistory />} />
              <Route path="support" element={<Support />} />
            </Route>
            
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute roleRequired="admin"><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="transactions" element={<AdminTransactions />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="model" element={<AdminModel />} />
              <Route path="support" element={<AdminSupport />} />
            </Route>
            
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
