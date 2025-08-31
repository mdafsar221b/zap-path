import React, { useState, useEffect } from 'react';
import './index.css';

const QUOTES = [
  "Future banana hai? Skibidi aura grind kar, NPC na ban.",
  "Believe kar… sigma aura se aadha rizz unlock ho jaata hai.",
  "Start kar warna fanum tax teri aura pe lag jaayega.",
  "Clock mat dekh… aura clockless hota hai, just keep skibidi going.",
  "Success = roz ke chhote effort + aura buff = full gyatt mode.",
  "Bro tu toh full Ohio aura main hai, keep grinding.",
  "NPC mat ban, rizz up aur apna streak maintain kar.",
];

// Helper to format milliseconds
const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000) % 60;
  const minutes = Math.floor(ms / (1000 * 60)) % 60;
  const hours = Math.floor(ms / (1000 * 60 * 60)) % 24;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds };
};

function App() {
  const [sobrietyDate, setSobrietyDate] = useState(null);
  const [currentDays, setCurrentDays] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [auraPoints, setAuraPoints] = useState(0);
  const [customStreaks, setCustomStreaks] = useState([]);
  const [customStreakName, setCustomStreakName] = useState('');
  const [quote, setQuote] = useState('');

  // Load saved data
  useEffect(() => {
    const savedDate = localStorage.getItem('sobrietyDate');
    const savedPoints = parseInt(localStorage.getItem('auraPoints'), 10) || 0;
    if (savedDate) {
      setSobrietyDate(savedDate);
      const start = new Date(savedDate);
      const now = new Date();
      const diffMs = now - start;
      const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      setCurrentDays(days);
      setAuraPoints(savedPoints + days * 10);
    }
    const savedCustomStreaks = JSON.parse(localStorage.getItem('customStreaks')) || [];
    setCustomStreaks(savedCustomStreaks);
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  // Update streak timer
  useEffect(() => {
    if (!sobrietyDate) return;
    const interval = setInterval(() => {
      const start = new Date(sobrietyDate);
      const now = new Date();
      const diffMs = now - start;
      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      setCurrentDays(days);
      setTimeElapsed(formatTime(diffMs));
      setAuraPoints(days * 10);
    }, 1000);
    return () => clearInterval(interval);
  }, [sobrietyDate]);

  // Main Streak functions
  const handleStartStreak = () => {
    const newDate = new Date().toISOString();
    setSobrietyDate(newDate);
    localStorage.setItem('sobrietyDate', newDate);
    setCurrentDays(0);
    setTimeElapsed({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    setAuraPoints(0);
    localStorage.setItem('auraPoints', 0);
  };

  const handleResetStreak = () => {
    if (auraPoints > 0) {
      const confirmReset = window.confirm(`Warning! You will lose ${auraPoints} Aura Points. Continue?`);
      if (!confirmReset) return;
    }
    setSobrietyDate(null);
    setCurrentDays(0);
    setTimeElapsed({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    setAuraPoints(0);
    localStorage.removeItem('sobrietyDate');
    localStorage.setItem('auraPoints', 0);
  };

  // Custom Streak functions
  const handleAddCustomStreak = () => {
    if (!customStreakName.trim()) return;
    const newStreak = {
      id: Date.now(),
      name: customStreakName.trim(),
      startDate: new Date().toISOString(),
    };
    const updatedStreaks = [...customStreaks, newStreak];
    setCustomStreaks(updatedStreaks);
    localStorage.setItem('customStreaks', JSON.stringify(updatedStreaks));
    setCustomStreakName('');
  };

  const handleResetCustomStreak = (id) => {
    const updatedStreaks = customStreaks.map(streak =>
      streak.id === id ? { ...streak, startDate: new Date().toISOString() } : streak
    );
    setCustomStreaks(updatedStreaks);
    localStorage.setItem('customStreaks', JSON.stringify(updatedStreaks));
  };

  const handleDeleteCustomStreak = (id) => {
    const updatedStreaks = customStreaks.filter(streak => streak.id !== id);
    setCustomStreaks(updatedStreaks);
    localStorage.setItem('customStreaks', JSON.stringify(updatedStreaks));
  };

  const auraLevel = Math.floor(auraPoints / 100);
  const pointsForNextLevel = 100 - (auraPoints % 100);

  return (
    <div className="min-h-screen bg-black text-white font-sans p-4 flex flex-col items-center">

      {/* Header */}
      <header className="w-full max-w-4xl text-center pt-8 pb-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">AuraPath</h1>
        <p className="text-gray-400 mt-2 italic">NPC se Sigma tak ka safar</p>
      </header>

      {/* Main Streak Circular */}
      <section className="w-full max-w-4xl bg-gray-900 p-8 rounded-lg shadow-xl mb-8 border border-gray-700 flex flex-col items-center">
        <h2 className="text-xl md:text-2xl font-semibold text-center mb-6">Main Streak</h2>

        {/* Glow Circle */}
        <div className="relative w-36 h-36 md:w-48 md:h-48 flex items-center justify-center aura-glow-circle mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-white opacity-20 animate-pulse"></div>
          <div className="text-4xl md:text-5xl font-extrabold text-white text-center">
            {currentDays} <span className="text-lg font-medium">days</span>
          </div>
        </div>

        {/* Time */}
        <div className="text-2xl md:text-3xl font-extrabold text-white text-center mb-4">
          {timeElapsed.hours}h {timeElapsed.minutes}m {timeElapsed.seconds}s
        </div>

        {/* Quote */}
        <p className="text-center italic text-gray-400 mb-6 px-4 max-w-lg mx-auto">"{quote}"</p>

        {/* Single Button */}
        <button
          onClick={sobrietyDate ? handleResetStreak : handleStartStreak}
          className="px-8 py-2 bg-white text-black text-base font-semibold rounded-md hover:bg-gray-200 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          {sobrietyDate ? 'Reset Aura' : 'Start Grind'}
        </button>
      </section>

      {/* Circular Aura Points */}


      <section className="w-full max-w-4xl mb-8 flex flex-col items-center">


        <h2 className="text-xl md:text-2xl font-semibold text-center mb-4">Aura Points</h2>

        <div className="relative w-36 h-36 md:w-48 md:h-48 flex items-center justify-center aura-glow-circle mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-white opacity-20 animate-pulse"></div>
        <div className="w-36 h-36 md:w-48 md:h-48 relative mb-4">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold">{auraPoints}</div>
            <div className="text-gray-400 text-sm">Level {auraLevel}</div>
          </div>
        </div>
        
        </div>

        <div className="text-gray-400 text-sm">Next level in {pointsForNextLevel} points</div>
      </section>

      {/* How Aura Works */}
      <section className="w-full max-w-4xl bg-gray-900 p-6 rounded-lg border border-gray-700 mb-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">How Aura Points Work</h2>
        <ul className="text-gray-400 list-disc list-inside space-y-2">
          <li>Each day you maintain your streak: <span className="text-white font-semibold">+10 Aura Points</span></li>
          <li>Resetting your streak removes all Aura Points</li>
          <li>Every 100 points = next Aura Level</li>
          <li>Check-in daily to earn bonus Aura Points</li>
          <li>Reach higher levels to unlock titles and bragging rights</li>
        </ul>
      </section>

      {/* Daily Aura Preview */}
      <section className="w-full max-w-4xl bg-gray-900 p-6 rounded-lg border border-gray-700 mb-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">Daily Aura Preview</h2>
        <p className="text-gray-400">
          Keep your streak today and earn <span className="text-white font-semibold">+10 Aura Points</span>!
        </p>
      </section>

      {/* Custom Streaks */}
      <section className="w-full max-w-4xl">
        <h2 className="text-xl md:text-2xl font-semibold text-center mb-6">Custom Aura Streaks</h2>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            value={customStreakName}
            onChange={(e) => setCustomStreakName(e.target.value)}
            placeholder="e.g., No Lays, Daily Gym, NPC detox"
            className="flex-grow p-3 border border-gray-700 bg-gray-900 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-500"
          />
          <button
            onClick={handleAddCustomStreak}
            className="px-6 py-2 bg-white text-black text-base rounded-md hover:bg-gray-200 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            Add New Grind
          </button>
        </div>
        <div className="space-y-4">
          {customStreaks.map((streak) => {
            const days = Math.floor(Math.abs(new Date() - new Date(streak.startDate)) / (1000 * 60 * 60 * 24));
            return (
              <div key={streak.id} className="bg-gray-900 p-5 rounded-lg flex flex-col sm:flex-row items-center justify-between border border-gray-700">
                <div className="text-center sm:text-left mb-3 sm:mb-0">
                  <h3 className="text-lg font-semibold">{streak.name}</h3>
                  <p className="text-sm text-gray-400">{days} {days === 1 ? 'Day' : 'Days'} aura stacked</p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleResetCustomStreak(streak.id)}
                    className="px-5 py-2 bg-white text-black text-sm rounded-md hover:bg-gray-200 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => handleDeleteCustomStreak(streak.id)}
                    className="px-5 py-2 bg-white text-black text-sm rounded-md hover:bg-gray-200 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
          {customStreaks.length === 0 && (
            <p className="text-center text-gray-500 py-4">No aura streaks yet. Start your sigma grind</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
