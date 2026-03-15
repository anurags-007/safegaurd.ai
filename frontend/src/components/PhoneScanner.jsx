import React, { useState } from 'react';
import { Phone, Search, AlertTriangle, ShieldCheck, Flag, Info, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';
import { checkPhoneNumber, reportPhoneNumber } from '../api';
import { clsx } from 'clsx';

export default function PhoneScanner() {
  const { lang } = useLanguage();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [reporting, setReporting] = useState(false);
  const [reportData, setReportData] = useState({ scam_type: '', description: '' });
  const [reportSuccess, setReportSuccess] = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;
    
    setLoading(true);
    setResult(null);
    setError('');
    setReportSuccess(false);
    
    try {
      const data = await checkPhoneNumber(phoneNumber);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || t[lang].invalid_phone);
    } finally {
      setLoading(false);
    }
  };

  const handleReport = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await reportPhoneNumber({
        phone_number: phoneNumber,
        ...reportData
      });
      setReportSuccess(true);
      setReporting(false);
      // Refresh check to show updated count
      const data = await checkPhoneNumber(phoneNumber);
      setResult(data);
    } catch (err) {
      alert(err.response?.data?.error || "Error submitting report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
          {t[lang].phone_checker_title}
        </h2>
        <p className="text-slate-600 text-lg font-medium max-w-2xl mx-auto">
          {t[lang].phone_checker_subtext}
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Search Input */}
        <div className="p-8 border-b border-slate-50">
          <form onSubmit={handleCheck} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400">
                <Phone size={24} />
              </div>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full pl-14 pr-6 py-5 text-xl bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 transition-all font-bold"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !phoneNumber.trim()}
              className="btn-primary px-10 py-5 flex items-center justify-center space-x-2 text-xl shadow-lg shadow-blue-600/20 active:scale-95 transition-all whitespace-nowrap"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Search size={24} />}
              <span>{t[lang].btn_scan_number}</span>
            </button>
          </form>
          {error && <p className="mt-3 text-red-600 font-bold flex items-center gap-2"><AlertTriangle size={16}/> {error}</p>}
        </div>

        {/* Result Area */}
        {result && (
          <div className={clsx(
            "p-8 transition-all animate-in fade-in slide-in-from-top-4",
            result.risk_level === 'HIGH' ? "bg-red-50/50" : 
            result.risk_level === 'MEDIUM' ? "bg-orange-50/50" : "bg-green-50/50"
          )}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className={clsx(
                  "p-4 rounded-2xl shadow-sm",
                  result.risk_level === 'HIGH' ? "bg-red-100 text-red-600" : 
                  result.risk_level === 'MEDIUM' ? "bg-orange-100 text-orange-600" : "bg-green-100 text-green-600"
                )}>
                  {result.risk_level === 'HIGH' ? <AlertTriangle size={36} /> : 
                   result.risk_level === 'MEDIUM' ? <Info size={36} /> : <ShieldCheck size={36} />}
                </div>
                <div>
                  <h3 className={clsx(
                    "text-2xl font-black mb-1 uppercase tracking-tight",
                    result.risk_level === 'HIGH' ? "text-red-900" : 
                    result.risk_level === 'MEDIUM' ? "text-orange-900" : "text-green-900"
                  )}>
                    {result.risk_level === 'HIGH' ? t[lang].scam_alert : 
                     result.risk_level === 'MEDIUM' ? t[lang].suspicious_number : t[lang].safe_number}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className={clsx(
                      "px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider",
                      result.risk_level === 'HIGH' ? "bg-red-200 text-red-800" : 
                      result.risk_level === 'MEDIUM' ? "bg-orange-200 text-orange-800" : "bg-green-200 text-green-800"
                    )}>
                      {t[lang].risk_level_title}: {t[lang][`risk_${result.risk_level.toLowerCase()}`]}
                    </span>
                    {result.reports > 0 && (
                      <span className="text-slate-500 font-bold text-sm">
                        {t[lang].reported_by} {result.reports} {t[lang].users_count}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {result.risk_level === 'LOW' && !reporting && (
                <button 
                  onClick={() => setReporting(true)}
                  className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
                >
                  <Flag size={18} />
                  <span>{t[lang].report_new_scam}</span>
                </button>
              )}
            </div>

            {result.scam_type && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{t[lang].possible_scam}</p>
                  <p className="text-slate-900 font-black text-lg">{result.scam_type}</p>
                </div>
                {result.description && (
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Details</p>
                    <p className="text-slate-700 font-medium">{result.description}</p>
                  </div>
                )}
              </div>
            )}

            {/* Always allow reporting even if already suspicious */}
            {!reporting && result.risk_level !== 'LOW' && (
               <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
                  <p className="text-slate-500 font-medium text-sm">
                    {t[lang].last_reported_text}: {new Date(result.last_reported).toLocaleDateString()}
                  </p>
                  <button 
                    onClick={() => setReporting(true)}
                    className="flex items-center gap-2 text-blue-600 font-bold hover:underline"
                  >
                    <Flag size={18} />
                    <span>Report Again</span>
                  </button>
               </div>
            )}
          </div>
        )}

        {/* Reporting Form */}
        {reporting && (
          <div className="p-8 bg-slate-50 border-t border-slate-200 animate-in fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-900">{t[lang].report_new_scam}</h3>
              <button onClick={() => setReporting(false)} className="text-slate-400 hover:text-slate-600 font-black">Cancel</button>
            </div>
            <form onSubmit={handleReport} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{t[lang].scam_type_label}</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. OTP Fraud, Bank Call"
                  value={reportData.scam_type}
                  onChange={(e) => setReportData({...reportData, scam_type: e.target.value})}
                  className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{t[lang].desc_label}</label>
                <textarea
                  placeholder="Tell us what happened..."
                  value={reportData.description}
                  onChange={(e) => setReportData({...reportData, description: e.target.value})}
                  className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 font-medium min-h-[100px]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Flag size={20} />}
                <span>{t[lang].btn_submit_report}</span>
              </button>
            </form>
          </div>
        )}

        {reportSuccess && !reporting && (
           <div className="p-8 bg-blue-50 text-blue-800 font-bold text-center border-t border-blue-100 flex items-center justify-center gap-2">
              <ShieldCheck size={20} />
              {t[lang].report_success}
           </div>
        )}
      </div>
    </section>
  );
}
