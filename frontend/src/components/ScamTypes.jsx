import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations as t } from '../translations';

const scams = [
  { icon: "🏦", key: "bank_kyc", name: "Bank KYC Scam / बैंक KYC धोखाधड़ी", desc: "Fake KYC update request to steal account details", descHi: "नकली KYC अपडेट के ज़रिए खाते की जानकारी चुराना" },
  { icon: "🎰", key: "lottery", name: "Lottery Fraud / लॉटरी धोखाधड़ी", desc: "You didn't win any lottery. This is always fake.", descHi: "आपने कोई लॉटरी नहीं जीती। यह हमेशा नकली होता है।" },
  { icon: "🚔", key: "digital_arrest", name: "Digital Arrest / डिजिटल अरेस्ट", desc: "Fake CBI/police threatening arrest to extort money", descHi: "नकली CBI/पुलिस गिरफ्तारी की धमकी देकर पैसे माँगना" },
  { icon: "💼", key: "job_scam", name: "Job Offer Scam / नौकरी का झाँसा", desc: "Fake work-from-home or high-paying job offer", descHi: "नकली वर्क-फ्रॉम-होम या ज़्यादा तनख्वाह का वादा" },
  { icon: "📱", key: "upi_fraud", name: "UPI / OTP Fraud / UPI / OTP धोखाधड़ी", desc: "Asking for UPI PIN or OTP — banks never ask for this", descHi: "UPI PIN या OTP माँगना — बैंक कभी नहीं माँगते" },
  { icon: "📦", key: "delivery", name: "Delivery Scam / डिलीवरी धोखाधड़ी", desc: "Fake delivery failed messages to steal personal info", descHi: "नकली डिलीवरी failed मैसेज से जानकारी चुराना" }
];

export default function ScamTypes() {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#EFF6FF] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center mb-12 tracking-tight">
          {t[lang].common_scams}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scams.map((scam, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{scam.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                {scam.name}
              </h3>
              <div className="space-y-1">
                <p className="text-sm text-slate-600 font-medium">
                  {lang === 'hi' ? scam.descHi : scam.desc}
                </p>
                {lang === 'hi' && (
                   <p className="text-[10px] text-slate-400 font-bold uppercase">{scam.desc}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
