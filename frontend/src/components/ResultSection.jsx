import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';
import RiskGauge from './RiskGauge';
import SignalCard from './SignalCard';

export default function ResultSection({ result }) {
  const { lang } = useLanguage();
  if (!result) return null;

  const { verdict, risk_pct, signals, recommendation } = result;

  const renderVerdictBanner = () => {
    if (risk_pct >= 65) {
      return (
        <div className="bg-red-50 border-l-[6px] border-red-600 p-6 rounded-r-2xl flex items-start space-x-4">
          <ShieldAlert className="text-red-600 mt-1 shrink-0" size={48} />
          <div>
            <h2 className="text-2xl font-bold text-red-900">{t[lang].danger_title}</h2>
            <p className="text-red-700 font-medium mt-1">{t[lang].danger_sub}</p>
          </div>
        </div>
      );
    }
    if (risk_pct >= 35) {
      return (
        <div className="bg-orange-50 border-l-[6px] border-orange-500 p-6 rounded-r-2xl flex items-start space-x-4">
          <AlertTriangle className="text-orange-500 mt-1 shrink-0" size={48} />
          <div>
            <h2 className="text-2xl font-bold text-orange-900">{t[lang].suspicious_title}</h2>
            <p className="text-orange-700 font-medium mt-1">{t[lang].suspicious_sub}</p>
          </div>
        </div>
      );
    }
    return (
      <div className="bg-green-50 border-l-[6px] border-green-600 p-6 rounded-r-2xl flex items-start space-x-4">
        <CheckCircle2 className="text-green-600 mt-1 shrink-0" size={48} />
        <div>
          <h2 className="text-2xl font-bold text-green-900">{t[lang].safe_title}</h2>
          <p className="text-green-700 font-medium mt-1">{t[lang].safe_sub}</p>
        </div>
      </div>
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 mt-8 space-y-8"
    >
      {/* Banner */}
      {renderVerdictBanner()}

      {/* Details Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Score Card */}
        <div className="md:col-span-5 card flex flex-col items-center justify-center py-10 shadow-lg">
          <RiskGauge score={risk_pct} verdict={verdict} />
          <div className="mt-8 text-center px-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-2">Verdict</h4>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              {recommendation}
            </p>
          </div>
        </div>

        {/* Signals Column */}
        <div className="md:col-span-7 space-y-6">
          <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <span>{t[lang].why_flagged}</span>
          </h3>
          <div className="space-y-4">
            {signals.filter(s => s.score > 0).map((signal, idx) => (
              <SignalCard key={idx} signal={signal} index={idx} />
            ))}
            {signals.filter(s => s.score > 0).length === 0 && (
              <div className="card text-center text-slate-400 italic py-10">
                No major fraud signals detected.
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
