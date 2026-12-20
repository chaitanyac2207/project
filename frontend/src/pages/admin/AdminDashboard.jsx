import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, DollarSign, Activity, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    const fetchSummary = async () => {
      const res = await axios.get('http://localhost:5000/api/admin/dashboard/summary', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSummary(res.data);
    };
    fetchSummary();
  }, [token]);

  // Mock trend data for demo
  const mockTrend = [
    { name: 'Mon', fraud_attempts: 4, amount: 2400 },
    { name: 'Tue', fraud_attempts: 3, amount: 1398 },
    { name: 'Wed', fraud_attempts: 12, amount: 9800 }, // Spike
    { name: 'Thu', fraud_attempts: 5, amount: 3908 },
    { name: 'Fri', fraud_attempts: 2, amount: 4800 },
    { name: 'Sat', fraud_attempts: 1, amount: 3800 },
    { name: 'Sun', fraud_attempts: 4, amount: 4300 },
  ];

  if (!summary) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Summary</h1>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Transactions</p>
              <h3 className="text-2xl font-bold">{summary.total_transactions}</h3>
            </div>
            <Activity className="w-8 h-8 text-blue-200" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Flagged Orders</p>
              <h3 className="text-2xl font-bold text-yellow-600">{summary.flagged_transactions}</h3>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-200" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Fraud Rate</p>
              <h3 className="text-2xl font-bold text-red-600">{summary.fraud_rate}%</h3>
            </div>
            <ShieldAlert className="w-8 h-8 text-red-200" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Amount at Risk</p>
              <h3 className="text-2xl font-bold text-green-600">${summary.amount_at_risk.toLocaleString()}</h3>
            </div>
            <DollarSign className="w-8 h-8 text-green-200" />
          </div>
        </div>
      </div>
      
      {/* Trend Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">7-Day Fraud Trend (Simulation)</h2>
        <div className="h-80 w-full">
          <ResponsiveContainer>
            <LineChart data={mockTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Line yAxisId="left" type="monotone" dataKey="fraud_attempts" stroke="#ef4444" strokeWidth={2} name="Fraud Attempts" />
              <Line yAxisId="right" type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={2} name="Amount at Risk ($)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
