import React from 'react';
import { Shield, ExternalLink, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <Shield className="fill-blue-500 text-blue-500" size={28} />
              <span className="text-2xl font-bold tracking-tighter">ScamGuard AI</span>
            </div>
            <p className="text-slate-400 font-medium leading-relaxed max-w-xs">
              {t[lang].footer_tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Information</h4>
            <ul className="grid grid-cols-2 gap-y-4 text-sm font-semibold">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home / होम</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Scan / स्कैन</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Report / रिपोर्ट</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Safety / सुरक्षा</a></li>
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Emergency</h4>
            <div className="space-y-4">
              <a 
                href="tel:1930" 
                className="flex items-center space-x-3 bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors border border-white/5"
              >
                <div className="text-orange-500"><Phone size={20} /></div>
                <div>
                  <div className="text-white font-black">1930</div>
                  <div className="text-[10px] font-bold uppercase tracking-tighter text-slate-500">Cyber Crime Helpline</div>
                </div>
              </a>
              <a 
                href="https://cybercrime.gov.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors border border-white/5"
              >
                <span className="font-bold text-sm">cybercrime.gov.in</span>
                <ExternalLink size={14} className="text-slate-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            {t[lang].made_in_india}
          </p>
          <div className="flex justify-center space-x-2">
            <div className="w-4 h-1 bg-[#FF9933]"></div>
            <div className="w-4 h-1 bg-white"></div>
            <div className="w-4 h-1 bg-[#138808]"></div>
          </div>
          <p className="text-[10px] text-slate-600">
            &copy; 2026 ScamGuard AI. Dedicated to a Fraud-Free India.
          </p>
        </div>
      </div>
    </footer>
  );
}
