import { motion, useInView } from 'framer-motion';
import { Upload, Zap, CheckCircle } from 'lucide-react';
import { useRef } from 'react';

export const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      icon: Upload,
      title: 'Post Food',
      description: 'Share your surplus food with location and details',
      color: 'emerald',
      direction: 'left',
    },
    {
      icon: Zap,
      title: 'Claim Instantly',
      description: 'Receivers find and claim food in real-time',
      color: 'amber',
      direction: 'right',
    },
    {
      icon: CheckCircle,
      title: 'Confirm Pickup',
      description: 'Complete the bridge with successful handover',
      color: 'sky',
      direction: 'left',
    },
  ];

  return (
    <div ref={ref} className="py-32 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-emerald-500" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Building bridges of compassion, one meal at a time
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-sky-400 transform -translate-y-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: step.direction === 'left' ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className={`mb-16 md:mb-0 flex ${
                index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
              }`}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl opacity-80 group-hover:opacity-100 transition-opacity shadow-2xl" />
                <div className="relative backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-2xl max-w-md">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`inline-block mb-6 p-6 rounded-2xl shadow-xl`}
                    style={{
                      background:
                        step.color === 'emerald'
                          ? 'linear-gradient(135deg, #34d399, #10b981)'
                          : step.color === 'amber'
                          ? 'linear-gradient(135deg, #fbbf24, #f59e0b)'
                          : 'linear-gradient(135deg, #60a5fa, #3b82f6)',
                    }}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </motion.div>

                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center font-bold text-2xl text-gray-800">
                    {index + 1}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>

                  <motion.div
                    className="absolute inset-0 rounded-3xl"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      background:
                        step.color === 'emerald'
                          ? 'linear-gradient(135deg, rgba(52, 211, 153, 0.1), rgba(16, 185, 129, 0.1))'
                          : step.color === 'amber'
                          ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1))'
                          : 'linear-gradient(135deg, rgba(96, 165, 250, 0.1), rgba(59, 130, 246, 0.1))',
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
