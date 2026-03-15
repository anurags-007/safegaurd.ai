import React from 'react';
import { ClipboardList, BrainCircuit, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';

const steps = [
  { 
    id: 1, 
    icon: ClipboardList, 
    titleKey: 'step1_title', 
    descKey: 'step1_desc' 
  },
  { 
    id: 2, 
    icon: BrainCircuit, 
    titleKey: 'step2_title', 
    descKey: 'step2_desc' 
  },
  { 
    id: 3, 
    icon: ShieldCheck, 
    titleKey: 'step3_title', 
    descKey: 'step3_desc' 
  }
];

export default function HowItWorks() {
  const { lang } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-extrabold text-slate-900 text-center mb-16 tracking-tight">
        {t[lang].how_it_works}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
        {/* Connection Lines (Desktop Only) */}
        <div className="hidden md:block absolute top-[60px] left-[20%] right-[20%] h-0.5 bg-orange-200 z-0" />
        
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center text-center relative z-10">
            <div className="relative mb-6">
              <div className="w-24 h-24 bg-white border-4 border-orange-400 rounded-full flex items-center justify-center shadow-lg">
                <step.icon size={40} className="text-blue-700" />
              </div>
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-[#FF9933] text-white rounded-full flex items-center justify-center font-black text-xl shadow-md border-4 border-white">
                {step.id}
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-3 uppercase tracking-tight">
              {t[lang][step.titleKey]}
            </h3>
            <p className="text-slate-600 font-medium leading-relaxed max-w-[240px]">
              {t[lang][step.descKey]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
