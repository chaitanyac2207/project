import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Send, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Support = () => {
  const [tickets, setTickets] = useState([]);
  const [activeTicket, setActiveTicket] = useState(null);
  const [newSubject, setNewSubject] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const { token } = useAuth();

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/support', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
      if (activeTicket) {
        const updated = res.data.find(t => t._id === activeTicket._id);
        if (updated) setActiveTicket(updated);
      }
    } catch (e) {
      toast.error('Failed to load tickets');
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/support', 
        { subject: newSubject, message: newMessage },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      toast.success('Ticket created!');
      setNewSubject('');
      setNewMessage('');
      setIsCreating(false);
      fetchTickets();
    } catch (e) {
      toast.error('Failed to create ticket');
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;
    try {
      await axios.post(`http://localhost:5000/api/support/${activeTicket._id}/reply`, 
        { message: replyMessage },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      toast.success('Reply sent!');
      setReplyMessage('');
      fetchTickets();
    } catch (e) {
      toast.error('Failed to send reply');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
      
      {/* Sidebar - Ticket List */}
      <div className="w-full md:w-1/3 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden h-[80vh]">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-blue-600"/> Support</h2>
          <button onClick={() => {setIsCreating(true); setActiveTicket(null);}} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors" title="New Ticket">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {tickets.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-sm">No support tickets yet.</div>
          ) : (
            tickets.map(ticket => (
              <div 
                key={ticket._id} 
                onClick={() => {setActiveTicket(ticket); setIsCreating(false);}}
                className={`p-4 border-b border-gray-50 cursor-pointer transition-colors ${activeTicket?._id === ticket._id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-gray-900 truncate pr-2">{ticket.subject}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${ticket.status === 'open' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                    {ticket.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{new Date(ticket.updated_at).toLocaleDateString()}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Content - Chat / Create */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[80vh] overflow-hidden">
        {isCreating ? (
          <div className="p-8 flex-1 overflow-y-auto">
            <h2 className="text-2xl font-black mb-6">Create New Ticket</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Subject / Issue Type</label>
                <select 
                  required
                  value={newSubject}
                  onChange={e => setNewSubject(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="" disabled>Select a topic...</option>
                  <option value="Order Issue">Order Issue (Blocked/Missing)</option>
                  <option value="Billing Question">Billing Question</option>
                  <option value="Account Security">Account Security</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                <textarea 
                  required
                  rows={6}
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder="Describe your issue in detail..."
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>
              <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2">
                <Send className="w-4 h-4" /> Submit Ticket
              </button>
            </form>
          </div>
        ) : activeTicket ? (
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900">{activeTicket.subject}</h2>
              <p className="text-sm text-gray-500">Ticket ID: {activeTicket._id}</p>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {activeTicket.messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-tl-none'}`}>
                    <p className="whitespace-pre-wrap">{msg.message}</p>
                    <p className={`text-[10px] mt-2 ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>
                      {new Date(msg.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleReply} className="flex gap-2">
                <input 
                  type="text" 
                  value={replyMessage}
                  onChange={e => setReplyMessage(e.target.value)}
                  placeholder="Type your reply..."
                  className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button type="submit" className="bg-gray-900 text-white p-3 rounded-xl hover:bg-gray-800 transition-colors">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-4">
            <MessageSquare className="w-16 h-16 opacity-20" />
            <p>Select a ticket or create a new one.</p>
          </div>
        )}
      </div>

    </motion.div>
  );
};

export default Support;
