import { motion } from 'framer-motion';
import { Heart, Users, Leaf, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export const HeroSection = ({ onGetStarted }: { onGetStarted: (role: string) => void }) => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'The food you save today might save a life tomorrow.';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400 rounded-full opacity-30"
            initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/70" />

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full opacity-20 blur-xl"
              />
              <Heart className="w-20 h-20 text-emerald-500 relative z-10" fill="currentColor" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-green-600 to-amber-600 bg-clip-text text-transparent"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Samartha Setu
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl text-gray-700 mb-4 h-20 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {typedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-1 h-8 bg-emerald-500 ml-1"
            />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-lg md:text-xl text-gray-600 mb-12"
          >
            Share surplus food instantly. Connect with those in need. Stay forever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="flex flex-wrap gap-6 justify-center"
          >
            {[
              { label: 'Post Food', icon: Leaf, color: 'emerald', role: 'donor' },
              { label: 'Find Food', icon: Users, color: 'amber', role: 'receiver' },
              { label: 'Get Involved', icon: Heart, color: 'sky', role: 'admin' },
            ].map((btn, i) => (
              <motion.button
                key={btn.label}
                onClick={() => onGetStarted(btn.role)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 + i * 0.2, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative px-8 py-4 bg-gradient-to-r from-${btn.color}-500 to-${btn.color}-600 text-white rounded-full font-semibold text-lg shadow-lg overflow-hidden`}
                style={{
                  background: btn.color === 'emerald'
                    ? 'linear-gradient(to right, #10b981, #059669)'
                    : btn.color === 'amber'
                    ? 'linear-gradient(to right, #f59e0b, #d97706)'
                    : 'linear-gradient(to right, #0ea5e9, #0284c7)',
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ scale: 0, opacity: 0.3 }}
                  whileHover={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <btn.icon className="w-5 h-5" />
                  {btn.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {[
            { icon: Users, value: '2,347', label: 'Meals Shared Today', color: 'emerald' },
            { icon: TrendingUp, value: '1,245', label: 'KG Food Saved This Week', color: 'amber' },
            { icon: Heart, value: '523', label: 'Active Donors Nearby', color: 'sky' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.8 + i * 0.2, type: 'spring' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-50 rounded-3xl opacity-80 group-hover:opacity-100 transition-opacity shadow-xl" />
              <div className="relative backdrop-blur-xl bg-white/50 rounded-3xl p-8 border border-white/20 shadow-2xl">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className={`inline-block mb-4 p-4 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-2xl shadow-lg`}
                  style={{
                    background: stat.color === 'emerald'
                      ? 'linear-gradient(to bottom right, #34d399, #059669)'
                      : stat.color === 'amber'
                      ? 'linear-gradient(to bottom right, #fbbf24, #d97706)'
                      : 'linear-gradient(to bottom right, #60a5fa, #0284c7)',
                  }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 + i * 0.2 }}
                  className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
