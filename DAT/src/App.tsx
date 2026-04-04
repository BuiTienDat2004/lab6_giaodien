/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Screen } from './types';
import { Onboarding } from './components/Onboarding';
import { Login } from './components/Login';
import { Home } from './components/Home';
import { Cart } from './components/Cart';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <Onboarding onStart={() => setCurrentScreen('login')} />;
      case 'login':
        return <Login onLogin={() => setCurrentScreen('home')} />;
      case 'home':
        return <Home />;
      case 'cart':
        return <Cart />;
      default:
        return <Onboarding onStart={() => setCurrentScreen('login')} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Navigation for Demo Purposes */}
      <div className="fixed top-4 right-4 z-[100] flex gap-2">
        {(['onboarding', 'login', 'home', 'cart'] as Screen[]).map((s) => (
          <button
            key={s}
            onClick={() => setCurrentScreen(s)}
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
              currentScreen === s 
                ? 'bg-primary text-white shadow-lg' 
                : 'bg-white/80 backdrop-blur-md text-primary hover:bg-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
