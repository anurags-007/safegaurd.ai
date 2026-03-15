import React from 'react';
import { XCircle, Flag, ShieldCheck, Phone, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';

export default function ActionCards() {
  const { lang } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-4 mt-16 pb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-10">
        {t[lang].what_to_do}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* DO NOT card */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex flex-col items-center text-center">
          <div className="bg-red-100 p-3 rounded-full text-red-600 mb-4">
            <XCircle size={32} />
          </div>
          <h3 className="text-lg font-extrabold text-red-900 mb-6 uppercase tracking-wider">{t[lang].do_not_title}</h3>
          <ul className="space-y-4 text-red-800 font-semibold text-sm">
            <li className="flex items-center space-x-2"><span>•</span> <span>{t[lang].action_no_click}</span></li>
            <li className="flex items-center space-x-2"><span>•</span> <span>{t[lang].action_no_otp}</span></li>
            <li className="flex items-center space-x-2"><span>•</span> <span>{t[lang].action_no_money}</span></li>
          </ul>
        </div>

        {/* REPORT card */}
        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg transform hover:-translate-y-1 transition-all">
          <div className="bg-orange-100 p-3 rounded-full text-orange-600 mb-4">
            <Flag size={32} />
          </div>
          <h3 className="text-lg font-extrabold text-orange-900 mb-6 uppercase tracking-wider">{t[lang].report_title}</h3>
          
          <a 
            href="https://cybercrime.gov.in" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-all flex items-center justify-center space-x-2 mb-4 shadow-md"
          >
            <span>{t[lang].btn_report_cyber}</span>
            <ExternalLink size={16} />
          </a>

          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-2 text-orange-700 font-bold mb-1">
              <Phone size={18} />
              <span>1930</span>
            </div>
            <p className="text-[10px] text-orange-600 font-bold uppercase tracking-widest">{t[lang].helpline_text}</p>
          </div>
        </div>

        {/* BLOCK card */}
        <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex flex-col items-center text-center">
          <div className="bg-green-100 p-3 rounded-full text-green-700 mb-4">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-lg font-extrabold text-green-800 mb-6 uppercase tracking-wider">{t[lang].block_title}</h3>
          <ul className="space-y-4 text-green-800 font-semibold text-sm">
            <li className="flex items-center space-x-2"><span>•</span> <span>{t[lang].action_block}</span></li>
            <li className="flex items-center space-x-2"><span>•</span> <span>{t[lang].action_spam}</span></li>
            <li className="flex items-center space-x-2"><span>•</span> <span>{t[lang].action_bank}</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
