import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';
import { clsx } from 'clsx';

export default function RiskGauge({ score, verdict }) {
  const { lang } = useLanguage();
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Count up animation
    setAnimatedScore(score);
  }, [score]);

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  const getColor = () => {
    if (score >= 65) return '#ef4444'; // Red
    if (score >= 35) return '#f59e0b'; // Orange/Saffron
    return '#138808'; // Indian Green
  };

  const getVerdictLabel = () => {
    if (score >= 65) return lang === 'hi' ? 'उच्च जोखिम' : 'HIGH RISK';
    if (score >= 35) return lang === 'hi' ? 'संदिग्ध' : 'SUSPICIOUS';
    return lang === 'hi' ? 'सुरक्षित' : 'SAFE';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 120 120">
          {/* Background Track */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="#E2E8F0"
            strokeWidth="10"
            fill="transparent"
          />
          {/* Animated Fill */}
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            stroke={getColor()}
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">{Math.round(animatedScore)}%</span>
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            {t[lang].risk_score}
          </span>
        </div>
      </div>
      
      <div className={clsx(
        "mt-4 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest",
        score >= 65 ? "bg-red-100 text-red-600" : 
        score >= 35 ? "bg-orange-100 text-orange-600" : "bg-green-100 text-green-700"
      )}>
        {getVerdictLabel()}
      </div>
    </div>
  );
}
