import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Check, X, Copy, Search, ShieldAlert, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [searchTxn, setSearchTxn] = useState('');
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const { token } = useAuth();

  const fetchTransactions = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/transactions', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchTransactions();
    const interval = setInterval(fetchTransactions, 10000);
    return () => clearInterval(interval);
  }, [token]);

  const handleReview = async (id, decision) => {
    await axios.patch(`http://localhost:5000/api/admin/transactions/${id}/review`, { decision }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchTransactions();
    toast.success(`Marked as ${decision === 'confirmed_fraud' ? 'Fraud' : 'Safe'}`);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Transaction ID copied!", { icon: "📋" });
  };

  const handleSearch = () => {
    const found = transactions.find(t => t.transaction_id === searchTxn || t.order_id === searchTxn);
    if (found) {
      setSelectedTxn(found);
      setIsSearchOpen(false);
    } else {
      toast.error("Transaction not found in recent history");
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Search Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Live Feed & Search</h1>
          <p className="text-gray-500 text-sm">Monitor and review flagged transactions in real-time.</p>
        </div>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search TXN-ID..." 
            value={searchTxn}
            onChange={(e) => setSearchTxn(e.target.value)}
            className="flex-1 sm:w-64 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button 
            onClick={handleSearch}
            className="bg-gray-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-800 transition-colors"
          >
            <Search className="w-4 h-4" /> Search
          </button>
        </div>
      </div>

      {/* Live Feed Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Risk Level</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {transactions.map(tx => (
                <tr key={tx._id} className={`hover:bg-gray-50 transition-colors ${tx.risk_level === 'High' && !tx.reviewed_by_admin ? 'bg-red-50/50' : tx.risk_level === 'Medium' && !tx.reviewed_by_admin ? 'bg-orange-50/50' : ''}`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono font-medium text-gray-900">{tx.transaction_id || 'N/A'}</span>
                      {tx.transaction_id && (
                        <button onClick={() => copyToClipboard(tx.transaction_id)} className="text-gray-400 hover:text-blue-600 transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(tx.created_at).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                    ${tx.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold
                      ${tx.risk_level === 'Low' ? 'bg-green-100 text-green-700' : 
                        tx.risk_level === 'Medium' ? 'bg-orange-100 text-orange-700' : 
                        'bg-red-100 text-red-700'}`}>
                      {tx.risk_level} ({(tx.fraud_probability * 100).toFixed(0)}%)
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {tx.reviewed_by_admin ? (
                      tx.admin_decision === 'confirmed_fraud' ? 
                      <span className="flex items-center gap-1 text-red-600 font-semibold"><ShieldAlert className="w-4 h-4"/> Fraud Confirmed</span> : 
                      <span className="flex items-center gap-1 text-green-600 font-semibold"><BadgeCheck className="w-4 h-4"/> Safe</span>
                    ) : (
                      tx.order_details?.status || 'Pending'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {!tx.reviewed_by_admin && tx.flagged ? (
                      <div className="flex space-x-3">
                        <button onClick={() => handleReview(tx._id, 'confirmed_fraud')} className="bg-red-100 text-red-700 p-1.5 rounded-lg hover:bg-red-200 transition-colors" title="Confirm Fraud">
                          <Check className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleReview(tx._id, 'false_positive')} className="bg-green-100 text-green-700 p-1.5 rounded-lg hover:bg-green-200 transition-colors" title="Mark False Positive">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => {setSelectedTxn(tx); setIsSearchOpen(true);}} className="text-blue-600 hover:underline text-xs font-semibold">View Details</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Details Modal */}
      <AnimatePresence>
        {selectedTxn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="bg-gray-900 p-6 flex justify-between items-center text-white">
                <div>
                  <h2 className="text-xl font-bold">Transaction Details</h2>
                  <p className="font-mono text-gray-400 text-sm mt-1">{selectedTxn.transaction_id || selectedTxn.order_id}</p>
                </div>
                <button onClick={() => setSelectedTxn(null)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Risk Assessment</p>
                    <p className={`text-lg font-black ${selectedTxn.risk_level === 'High' ? 'text-red-600' : 'text-green-600'}`}>
                      {selectedTxn.risk_level} ({(selectedTxn.fraud_probability * 100).toFixed(1)}%)
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                    <p className="text-lg font-black text-gray-900">${selectedTxn.amount.toFixed(2)}</p>
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 mb-3 border-b pb-2">Customer Context</h3>
                <div className="space-y-2 text-sm text-gray-700 mb-6">
                  <p><span className="font-semibold w-32 inline-block">User ID:</span> {selectedTxn.user_id}</p>
                  <p><span className="font-semibold w-32 inline-block">IP Address:</span> {selectedTxn.order_details?.ip_address}</p>
                  <p><span className="font-semibold w-32 inline-block">Device:</span> {selectedTxn.order_details?.device_info}</p>
                  <p><span className="font-semibold w-32 inline-block">Shipping:</span> {selectedTxn.order_details?.shipping_address}</p>
                  <p><span className="font-semibold w-32 inline-block">Billing:</span> {selectedTxn.order_details?.billing_address}</p>
                </div>

                {selectedTxn.order_details?.items && (
                  <>
                    <h3 className="font-bold text-gray-900 mb-3 border-b pb-2">Purchased Items</h3>
                    <ul className="space-y-2 mb-4">
                      {selectedTxn.order_details.items.map((item, i) => (
                        <li key={i} className="flex justify-between text-sm bg-gray-50 p-2 rounded">
                          <span>{item.quantity}x {item.name}</span>
                          <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminTransactions;
