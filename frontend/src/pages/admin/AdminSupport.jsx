import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { MessageSquare, Send, User } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const AdminSupport = () => {
  const [tickets, setTickets] = useState([]);
  const [activeTicket, setActiveTicket] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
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

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;
    try {
      await axios.post(`http://localhost:5000/api/support/${activeTicket._id}/reply`, 
        { message: replyMessage },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      toast.success('Reply sent to customer!');
      setReplyMessage('');
      fetchTickets();
    } catch (e) {
      toast.error('Failed to send reply');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col md:flex-row gap-6 h-[80vh]">
      
      {/* Sidebar - Ticket List */}
      <div className="w-full md:w-1/3 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden h-full">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <h2 className="font-bold text-gray-800 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-blue-600"/> Customer Support Tickets</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {tickets.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-sm">No tickets found.</div>
          ) : (
            tickets.map(ticket => (
              <div 
                key={ticket._id} 
                onClick={() => setActiveTicket(ticket)}
                className={`p-4 border-b border-gray-50 cursor-pointer transition-colors ${activeTicket?._id === ticket._id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900 truncate pr-2">{ticket.subject}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${ticket.status === 'open' ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-700'}`}>
                    {ticket.status}
                  </span>
                </div>
                <p className="text-xs text-gray-600 font-medium mb-1 flex items-center gap-1"><User className="w-3 h-3"/> {ticket.user_name} ({ticket.user_email})</p>
                <p className="text-[10px] text-gray-400">{new Date(ticket.updated_at).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Content - Chat */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden">
        {activeTicket ? (
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900">{activeTicket.subject}</h2>
              <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                <User className="w-4 h-4" /> {activeTicket.user_name} &lt;{activeTicket.user_email}&gt;
              </p>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {activeTicket.messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl ${msg.sender === 'admin' ? 'bg-gray-900 text-white rounded-tr-none' : 'bg-blue-50 text-gray-900 border border-blue-100 rounded-tl-none'}`}>
                    <div className="font-bold text-xs mb-1 opacity-50 uppercase">{msg.sender === 'admin' ? 'You' : 'Customer'}</div>
                    <p className="whitespace-pre-wrap">{msg.message}</p>
                    <p className="text-[10px] mt-2 opacity-60">
                      {new Date(msg.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleReply} className="flex gap-2">
                <textarea 
                  required
                  rows={2}
                  value={replyMessage}
                  onChange={e => setReplyMessage(e.target.value)}
                  placeholder="Type your response to the customer..."
                  className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
                <button type="submit" className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 font-bold">
                  <Send className="w-5 h-5" /> Reply
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-4">
            <MessageSquare className="w-16 h-16 opacity-20" />
            <p>Select a ticket to view and reply.</p>
          </div>
        )}
      </div>

    </motion.div>
  );
};

export default AdminSupport;
