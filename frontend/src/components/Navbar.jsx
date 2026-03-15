import React from 'react';
import { Shield, Phone, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 bg-indigo-600 text-white shadow-md h-[60px] flex items-center px-4 md:px-8">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Shield className="fill-white text-indigo-600" size={24} />
          <span className="text-xl font-bold tracking-tight">
            {t[lang].navbar_logo}
          </span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleLang}
            className="flex items-center space-x-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors text-sm font-medium"
            aria-label="Toggle Language"
          >
            <Languages size={16} />
            <span>{t[lang].lang_toggle}</span>
          </button>

          <a
            href="tel:1930"
            className="flex items-center space-x-1.5 bg-orange-500 hover:bg-orange-600 px-4 py-1.5 rounded-full transition-colors text-sm font-bold shadow-sm"
          >
            <Phone size={16} className="fill-current" />
            <span className="hidden sm:inline">{t[lang].helpline}</span>
            <span className="sm:hidden">1930</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
