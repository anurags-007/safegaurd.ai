import React, { useState } from 'react';
import { PhoneOff, Globe, BarChart3, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';
import { reportScam } from '../api';

const categories = [
  { id: 'upi_fraud', name: 'UPI Fraud / यूपीआई धोखाधड़ी' },
  { id: 'bank_fraud', name: 'Bank Fraud / बैंक धोखाधड़ी' },
  { id: 'digital_arrest', name: 'Digital Arrest / डिजिटल अरेस्ट' },
  { id: 'job_scam', name: 'Job Scam / नौकरी का झाँसा' },
  { id: 'lottery', name: 'Lottery / लॉटरी' },
  { id: 'other', name: 'Other / अन्य' },
];

export default function CommunityReport({ stats }) {
  const { lang } = useLanguage();
  const [loading, setLoading] = useState({ phone: false, web: false });
  const [success, setSuccess] = useState({ phone: false, web: false });

  const handleReport = async (type, data) => {
    setLoading(prev => ({ ...prev, [type]: true }));
    try {
      await reportScam(data);
      setSuccess(prev => ({ ...prev, [type]: true }));
      setTimeout(() => setSuccess(prev => ({ ...prev, [type]: false })), 3000);
    } catch (err) {
      alert("Failed to report. Please try again.");
    } finally {
      setLoading(prev => ({ ...prev, [type]: false }));
    }
  };

  return (
    <section className="bg-slate-50 border-y border-slate-200 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">{t[lang].community_title}</h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium">{t[lang].community_sub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Phone */}
          <div className="card shadow-sm border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-red-100 p-2.5 rounded-xl text-red-600">
                <PhoneOff size={24} />
              </div>
              <h3 className="font-bold text-slate-800 uppercase tracking-tight">{t[lang].report_phone}</h3>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              handleReport('phone', {
                type: 'phone',
                content: e.target.phone.value,
                category: e.target.category.value
              });
              e.target.reset();
            }}>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{t[lang].label_phone}</label>
                <input 
                  required
                  name="phone"
                  placeholder="+91 00000 00000"
                  className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-600 focus:outline-none text-sm"
                />
              </div>
              <div className="relative">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Category</label>
                <select 
                  name="category"
                  className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-600 focus:outline-none text-sm appearance-none bg-white"
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <ChevronDown className="absolute right-3 bottom-3.5 text-slate-400 pointer-events-none" size={16} />
              </div>
              <button 
                type="submit"
                disabled={loading.phone}
                className="w-full btn-primary py-3 flex items-center justify-center space-x-2"
              >
                {success.phone ? <CheckCircle2 /> : null}
                <span>{success.phone ? "Reported!" : t[lang].btn_report_num}</span>
              </button>
            </form>
          </div>

          {/* Report Website */}
          <div className="card shadow-sm border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-red-100 p-2.5 rounded-xl text-red-600">
                <Globe size={24} />
              </div>
              <h3 className="font-bold text-slate-800 uppercase tracking-tight">{t[lang].report_web}</h3>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              handleReport('web', {
                type: 'url',
                content: e.target.url.value,
                description: e.target.why.value,
                category: 'phishing'
              });
              e.target.reset();
            }}>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{t[lang].label_url}</label>
                <input 
                  required
                  name="url"
                  placeholder="https://scam-site.xyz"
                  className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-600 focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  {t[lang].label_why} <span className="text-slate-400">({t[lang].optional})</span>
                </label>
                <input 
                  name="why"
                  className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-600 focus:outline-none text-sm"
                />
              </div>
              <button 
                type="submit"
                disabled={loading.web}
                className="w-full btn-primary py-3 flex items-center justify-center space-x-2"
              >
                {success.web ? <CheckCircle2 /> : null}
                <span>{success.web ? "Reported!" : t[lang].btn_report_web}</span>
              </button>
            </form>
          </div>

          {/* Stats Display */}
          <div className="bg-white border-2 border-blue-100 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600">
                <BarChart3 size={24} />
              </div>
              <h3 className="font-bold text-slate-800 uppercase tracking-tight">{t[lang].stats_title}</h3>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-3xl font-extrabold text-[#1B4FD8]">
                  {stats?.total_reports?.toLocaleString() || '2,847'}
                </div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">{t[lang].stat_scams}</p>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-800">1,203</div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">{t[lang].stat_numbers}</p>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-800">489</div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">{t[lang].stat_sites}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Live Community Updates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
