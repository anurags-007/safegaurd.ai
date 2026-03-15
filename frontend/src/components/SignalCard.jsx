import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';

export default function SignalCard({ signal, index }) {
  const { lang } = useLanguage();
  
  const getBarColor = (score) => {
    if (score >= 70) return '#DC2626'; // Danger Red
    if (score >= 40) return '#FF9933'; // Warning Saffron
    return '#138808'; // Safe Green
  };

  const getEmoji = (name) => {
    if (name.includes("Urgency")) return "⏰";
    if (name.includes("Link")) return "🔗";
    if (name.includes("Authority")) return "🏛";
    if (name.includes("Reward")) return "💰";
    if (name.includes("Fear")) return "🚔";
    if (name.includes("Payment")) return "💸";
    if (name.includes("Isolation")) return "🔒";
    return "🚩";
  };

  const signalKeyMap = {
    "Urgency Pressure": "signal_urgency",
    "Authority Impersonation": "signal_authority",
    "Unrealistic Reward": "signal_reward",
    "Fear / Threat": "signal_fear",
    "Suspicious Payment": "signal_payment",
    "Suspicious URL": "signal_url",
    "Suspicious Link": "signal_url",
    "Isolation Tactic": "signal_isolation"
  };

  const descKeyMap = {
    "Urgency Pressure": "desc_urgency",
    "Authority Impersonation": "desc_authority",
    "Unrealistic Reward": "desc_reward",
    "Fear / Threat": "desc_fear",
    "Suspicious Payment": "desc_payment",
    "Suspicious URL": "desc_url",
    "Suspicious Link": "desc_url",
    "Isolation Tactic": "desc_isolation"
  };

  const signalLabel = t[lang][signalKeyMap[signal.name]] || signal.name;
  const signalDesc = t[lang][descKeyMap[signal.name]] || signal.description;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl space-y-4"
    >
      <div className="flex justify-between items-center text-base">
        <div className="flex items-center space-x-3 font-bold text-slate-900">
          <span className="text-xl">{getEmoji(signal.name)}</span>
          <span>{signalLabel}</span>
        </div>
        <span className="font-black text-slate-900 bg-white px-2 py-1 rounded-lg border border-slate-200">{signal.score}%</span>
      </div>

      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${signal.score}%` }}
          transition={{ delay: (index * 0.1) + 0.3, duration: 0.6 }}
          className="h-full rounded-full shadow-inner"
          style={{ backgroundColor: getBarColor(signal.score) }}
        />
      </div>

      <p className="text-base text-slate-600 leading-relaxed font-semibold">
        {signalDesc}
      </p>
    </motion.div>
  );
}
