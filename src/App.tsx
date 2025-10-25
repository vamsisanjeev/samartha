import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { LiveMapPreview } from './components/LiveMapPreview';
import { JoinMovement } from './components/JoinMovement';
import { DonorDashboard } from './components/DonorDashboard';
import { ReceiverDashboard } from './components/ReceiverDashboard';
import { AdminDashboard } from './components/AdminDashboard';

function App() {
  const [activeView, setActiveView] = useState<'landing' | 'donor' | 'receiver' | 'admin'>('landing');

  const handleGetStarted = (role: string) => {
    setActiveView(role as 'donor' | 'receiver' | 'admin');
  };

  const handleBack = () => {
    setActiveView('landing');
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {activeView === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection onGetStarted={handleGetStarted} />
            <HowItWorks />
            <LiveMapPreview />
            <JoinMovement onGetStarted={handleGetStarted} />
          </motion.div>
        )}

        {activeView === 'donor' && (
          <motion.div
            key="donor"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <DonorDashboard onBack={handleBack} />
          </motion.div>
        )}

        {activeView === 'receiver' && (
          <motion.div
            key="receiver"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <ReceiverDashboard onBack={handleBack} />
          </motion.div>
        )}

        {activeView === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <AdminDashboard onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
