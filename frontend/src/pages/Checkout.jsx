import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  
  const [shipping, setShipping] = useState('123 Main St, New York, NY');
  const [billing, setBilling] = useState('123 Main St, New York, NY');
  const [payment, setPayment] = useState('credit_card');
  const [device, setDevice] = useState('desktop');
  const [status, setStatus] = useState(null); // 'submitting', 'success', 'review', 'blocked'

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const res = await axios.post('http://localhost:5000/api/orders', {
        items: cart,
        payment_method: payment,
        shipping_address: shipping,
        billing_address: billing,
        device_info: device,
        ip_address: '192.168.1.1'
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const { risk_level } = res.data;
      
      if (risk_level === 'Low') setStatus('success');
      else if (risk_level === 'Medium') setStatus('review');
      else setStatus('blocked');
      
      clearCart();
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-6">Your transaction was approved instantly.</p>
        <button onClick={() => navigate('/')} className="text-blue-600 hover:underline">Return to Shop</button>
      </div>
    );
  }
  
  if (status === 'review') {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow border-t-4 border-yellow-500">
        <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Order Under Review</h2>
        <p className="text-gray-600 mb-6">Our security system flagged this transaction for manual review. We will notify you once approved.</p>
        <button onClick={() => navigate('/')} className="text-blue-600 hover:underline">Return to Shop</button>
      </div>
    );
  }
  
  if (status === 'blocked') {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow border-t-4 border-red-500">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Transaction Blocked</h2>
        <p className="text-gray-600 mb-6">This transaction was declined due to high fraud risk.</p>
        <button onClick={() => navigate('/')} className="text-blue-600 hover:underline">Return to Shop</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Shipping Address</label>
          <input className="w-full border rounded p-2" value={shipping} onChange={e => setShipping(e.target.value)} />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Billing Address (Change to trigger fraud rule)</label>
          <input className="w-full border rounded p-2" value={billing} onChange={e => setBilling(e.target.value)} />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Payment Method</label>
          <select className="w-full border rounded p-2" value={payment} onChange={e => setPayment(e.target.value)}>
            <option value="credit_card">Credit Card</option>
            <option value="paypal">PayPal</option>
          </select>
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Simulate Device (Change to trigger fraud rule)</label>
          <select className="w-full border rounded p-2" value={device} onChange={e => setDevice(e.target.value)}>
            <option value="desktop">Desktop</option>
            <option value="mobile">Mobile (New Device)</option>
            <option value="tablet">Tablet (New Device)</option>
          </select>
        </div>
        <button 
          disabled={status === 'submitting'}
          className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 disabled:opacity-50"
        >
          {status === 'submitting' ? 'Processing...' : `Pay $${total.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
