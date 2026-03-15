import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';
import { ShieldCheck, Clock, Users } from 'lucide-react';

export default function Hero() {
  const { lang } = useLanguage();

  return (
    <div className="bg-gradient-to-br from-[#1B4FD8] to-[#1E40AF] text-white py-16 px-4 md:py-24 text-center">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
          {t[lang].hero_title}
        </h1>
        <p className="text-lg md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-semibold">
          {t[lang].hero_subtext}
        </p>
      </div>

      {/* Trust Badges */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
        <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-2 md:space-y-0 text-center md:text-left">
          <div className="bg-white/20 p-3 rounded-2xl">
            <ShieldCheck size={32} />
          </div>
          <span className="text-base md:text-lg font-bold leading-tight">{t[lang].badge_ai}</span>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-2 md:space-y-0 text-center md:text-left">
          <div className="bg-white/20 p-3 rounded-2xl">
            <Clock size={32} />
          </div>
          <span className="text-base md:text-lg font-bold leading-tight">{t[lang].badge_results}</span>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-2 md:space-y-0 text-center md:text-left">
          <div className="bg-white/20 p-3 rounded-2xl">
            <Users size={32} />
          </div>
          <span className="text-base md:text-lg font-bold leading-tight">{t[lang].badge_users}</span>
        </div>
      </div>
    </div>
  );
}
