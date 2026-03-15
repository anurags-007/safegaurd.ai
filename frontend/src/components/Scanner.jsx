import React, { useState } from 'react';
import { MessageSquare, Mail, Link2, PhoneCall, Search, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';
import { clsx } from 'clsx';

const scannerTabs = [
  { id: 'message', icon: MessageSquare, labelKey: 'tab_message', placeholderKey: 'placeholder_message' },
  { id: 'email', icon: Mail, labelKey: 'tab_email', placeholderKey: 'placeholder_email' },
  { id: 'url', icon: Link2, labelKey: 'tab_link', placeholderKey: 'placeholder_link' },
  { id: 'call', icon: PhoneCall, labelKey: 'tab_call', placeholderKey: 'placeholder_call' },
];

const examples = [
  { text: "URGENT: Your SBI account is suspended due to KYC. Update immediately at http://sbi-secure-kyc.xyz/login", labelKey: "try_kyc" },
  { text: "Congratulations! You won a cash prize of 25 Lakhs in KBC Lucky Draw. Call Mr. Rana at +91-9123456789.", labelKey: "try_lottery" },
  { text: "Cyber Officer here. Your parcel with drugs is seized. Digital arrest initiated. Pay fine to avoid jail.", labelKey: "try_arrest" }
];

export default function Scanner({ onScan, loading }) {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('message');
  const [content, setContent] = useState('');

  const handleScan = () => {
    if (!content.trim()) return;
    onScan(content, activeTab);
  };

  const handleClear = () => {
    setContent('');
  };

  return (
    <section className="max-w-4xl mx-auto -mt-12 px-4 relative z-10">
      <div className="card shadow-2xl space-y-8 !pt-10">
        {/* Tab Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {scannerTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "flex items-center justify-center space-x-3 px-4 py-4 transition-all font-bold text-base md:text-lg",
                activeTab === tab.id ? "pill-active shadow-xl shadow-blue-500/30" : "pill-inactive hover:bg-slate-50 shadow-sm"
              )}
            >
              <tab.icon size={22} />
              <span>{t[lang][tab.labelKey]}</span>
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="relative">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t[lang][scannerTabs.find(t => t.id === activeTab).placeholderKey]}
            className="w-full min-h-[180px] p-6 text-lg border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 transition-all resize-none shadow-inner bg-slate-50 font-medium"
            maxLength={5000}
          />
          <div className={clsx(
            "absolute bottom-4 right-4 text-sm font-black px-3 py-1 rounded-lg",
            content.length > 5000 ? "bg-red-100 text-red-600" : 
            content.length > 4000 ? "bg-orange-100 text-orange-600" : "text-slate-400"
          )}>
            {content.length} / 5000 {t[lang].char_count}
          </div>
        </div>

        {/* Examples */}
        <div className="flex flex-wrap gap-3">
          {examples.map((ex, i) => (
            <button
              key={i}
              onClick={() => setContent(ex.text)}
              className="px-4 py-2 text-sm font-bold bg-blue-50 text-blue-700 border-2 border-blue-100 rounded-2xl hover:bg-blue-100 transition-all shadow-sm"
            >
              {t[lang][ex.labelKey]}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={handleScan}
            disabled={loading || !content.trim()}
            className="btn-primary w-full flex items-center justify-center space-x-3 h-16 text-xl disabled:opacity-50 shadow-xl shadow-blue-600/30 active:scale-95 transform transition-transform"
          >
            {loading ? (
              <>
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{t[lang].analyzing}</span>
              </>
            ) : (
              <>
                <Search size={26} />
                <span>{t[lang].analyze_btn}</span>
              </>
            )}
          </button>
          
          {content && (
            <button
              onClick={handleClear}
              className="px-8 py-4 text-slate-500 font-bold flex items-center justify-center space-x-2 hover:text-red-500 transition-colors text-base"
            >
              <RotateCcw size={20} />
              <span>Clear / साफ़ करें</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
