import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, LogOut, LayoutDashboard, AlertTriangle, PieChart, Activity, MessageSquare } from 'lucide-react';

const AdminLayout = () => {
  const { logout, user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 flex items-center space-x-2 border-b border-gray-800">
          <Shield className="w-8 h-8 text-blue-400" />
          <span className="text-xl font-bold">FraudOps</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/admin" className="flex items-center p-2 rounded hover:bg-gray-800">
            <LayoutDashboard className="w-5 h-5 mr-3"/> Dashboard
          </Link>
          <Link to="/admin/transactions" className="flex items-center p-2 rounded hover:bg-gray-800">
            <AlertTriangle className="w-5 h-5 mr-3"/> Live Feed
          </Link>
          <Link to="/admin/analytics" className="flex items-center p-2 rounded hover:bg-gray-800">
            <PieChart className="w-5 h-5 mr-3"/> Analytics
          </Link>
          <Link to="/admin/model" className="flex items-center p-2 rounded hover:bg-gray-800">
            <Activity className="w-5 h-5 mr-3"/> Model Perf
          </Link>
          <Link to="/admin/support" className="flex items-center p-2 rounded hover:bg-gray-800">
            <MessageSquare className="w-5 h-5 mr-3"/> Support Tickets
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800 flex justify-between items-center">
          <span className="text-sm text-gray-400">{user?.name}</span>
          <button onClick={logout} className="text-gray-400 hover:text-white">
            <LogOut className="w-5 h-5"/>
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10 h-16 flex items-center px-6">
          <h2 className="text-xl font-semibold text-gray-800">Admin Control Panel</h2>
        </header>
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
