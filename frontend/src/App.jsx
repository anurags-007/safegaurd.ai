import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scanner from './components/Scanner';
import PhoneScanner from './components/PhoneScanner';
import ResultSection from './components/ResultSection';
import ActionCards from './components/ActionCards';
import CommunityReport from './components/CommunityReport';
import HowItWorks from './components/HowItWorks';
import ScamTypes from './components/ScamTypes';
import Footer from './components/Footer';
import { scanContent, getStats } from './api';
import { useLanguage } from './context/LanguageContext';

function App() {
  const { lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [stats, setStats] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.error("Stats fetch error");
    }
  };

  const handleScan = async (content, type) => {
    setLoading(true);
    setResult(null);
    try {
      const data = await scanContent(content, type);
      setResult(data);
      // Update stats and scroll to result
      fetchStats();
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      alert(err.response?.data?.error || "Error analyzing content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen Selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <Scanner onScan={handleScan} loading={loading} />

        <div ref={resultRef}>
          {result && <ResultSection result={result} />}
        </div>

        <PhoneScanner />

        {result && <ActionCards />}

        <HowItWorks />
        
        <ScamTypes />

        <CommunityReport stats={stats} />
      </main>
      <Footer />
    </div >
  );
}

export default App;
