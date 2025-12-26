import React, { useState, useEffect } from 'react';
import { Trophy, CheckCircle, AlertTriangle, MapPin, CornerUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import avatar from './assets/avatar.png';

const ButtonApp = () => {
  const [score, setScore] = useState(0);
  const [animations, setAnimations] = useState([]);

  const playSound = (type) => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'success') {
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
    } else {
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.1);
    }
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  };

  const handleAction = (label, points, type) => {
    setScore(prev => prev + points);
    playSound(points > 0 ? 'success' : 'fail');
    
    const id = Date.now();
    setAnimations(prev => [...prev, { id, label, points }]);
    setTimeout(() => {
      setAnimations(prev => prev.filter(a => a.id !== id));
    }, 1000);
  };

  const buttons = [
    { label: "did not miss green light", points: 10, icon: <CheckCircle className="w-6 h-6" />, color: "bg-green-500" },
    { label: "stopped like an idiot", points: -5, icon: <AlertTriangle className="w-6 h-6" />, color: "bg-red-500" },
    { label: "nice stop", points: 5, icon: <MapPin className="w-6 h-6" />, color: "bg-blue-500" },
    { label: "nice turn", points: 5, icon: <CornerUpRight className="w-6 h-6" />, color: "bg-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 font-sans text-white">
      <div className="mb-12 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center gap-4 mb-4"
        >
          <img 
            src={avatar} 
            alt="Avatar" 
            className="w-32 h-32 rounded-full border-4 border-slate-700 shadow-2xl object-cover"
          />
          <h1 className="text-3xl font-bold tracking-tight text-slate-300">Try not to Kill Yourself</h1>
        </motion.div>
        <motion.div 
          key={score}
          initial={{ scale: 1.5, color: "#facc15" }}
          animate={{ scale: 1, color: "#ffffff" }}
          className="text-6xl font-black"
        >
          {score}
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {buttons.map((btn, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleAction(btn.label, btn.points)}
            className={`${btn.color} p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center gap-3 transition-colors hover:brightness-110`}
          >
            {btn.icon}
            <span className="text-lg font-semibold text-center leading-tight">
              {btn.label}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
        <AnimatePresence>
          {animations.map(anim => (
            <motion.div
              key={anim.id}
              initial={{ y: 0, opacity: 0, scale: 0.5 }}
              animate={{ y: -100, opacity: 1, scale: 1.5 }}
              exit={{ opacity: 0 }}
              className="absolute text-3xl font-bold flex flex-col items-center"
            >
              <span className={anim.points > 0 ? "text-green-400" : "text-red-400"}>
                {anim.points > 0 ? `+${anim.points}` : anim.points}
              </span>
              <span className="text-sm opacity-80">{anim.label}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ButtonApp;
