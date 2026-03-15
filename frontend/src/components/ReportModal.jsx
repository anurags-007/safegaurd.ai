import React, { useState } from 'react';
import { X, Flag, CheckCircle2 } from 'lucide-react';
import { reportScam } from '../api';

const categories = [
  { id: 'upi_fraud', name: 'UPI / Payment Fraud' },
  { id: 'phishing', name: 'Phishing Link' },
  { id: 'lottery', name: 'Lottery / Prize Scam' },
  { id: 'impersonation', name: 'Identity Impersonation' },
  { id: 'other', name: 'Other Fraud' },
];

export default function ReportModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    type: 'message',
    content: '',
    category: 'upi_fraud',
    description: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await reportScam(formData);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setFormData({ type: 'message', content: '', category: 'upi_fraud', description: '' });
      }, 2000);
    } catch (err) {
      alert('Failed to submit report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="glass w-full max-w-md p-6 relative">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-500 hover:text-white"
        >
          <X size={20} />
        </button>

        {success ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <CheckCircle2 className="text-green-500" size={60} />
            <h3 className="text-xl font-bold text-white">Report Submitted!</h3>
            <p className="text-slate-400">Thank you for helping the community stay safe.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center space-x-2 mb-6">
              <Flag className="text-indigo-500" size={24} />
              <h2 className="text-xl font-bold text-white">Report a Scam</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Scam Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-slate-200"
                >
                  <option value="message">Phone Number / SMS</option>
                  <option value="url">Website URL</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Scam Content / Phone</label>
                <input 
                  required
                  type="text"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  placeholder="+91 or https://..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-slate-200"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-slate-200"
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Description (Optional)</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-slate-200 h-20 resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full btn-primary mt-4 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Report'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
