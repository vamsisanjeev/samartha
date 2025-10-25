import { motion, useInView } from 'framer-motion';
import { MapPin, Navigation, Leaf, Heart } from 'lucide-react';
import { useRef } from 'react';

export const LiveMapPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const locations = [
    { x: 20, y: 30, type: 'donor', delay: 0 },
    { x: 45, y: 50, type: 'receiver', delay: 0.2 },
    { x: 70, y: 40, type: 'donor', delay: 0.4 },
    { x: 55, y: 70, type: 'receiver', delay: 0.6 },
    { x: 30, y: 65, type: 'donor', delay: 0.8 },
  ];

  return (
    <div ref={ref} className="py-32 bg-gradient-to-b from-emerald-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
            Live Food Network
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real-time connections happening across your community
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-5xl mx-auto relative"
        >
          <div className="relative backdrop-blur-xl bg-white/50 rounded-3xl border border-white/20 shadow-2xl overflow-hidden" style={{ height: '500px' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/50 via-white/50 to-sky-100/50">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-px h-full bg-gray-200"
                  style={{ left: `${i * 5}%` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ delay: i * 0.05 }}
                />
              ))}
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-full h-px bg-gray-200"
                  style={{ top: `${i * 10}%` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ delay: i * 0.05 }}
                />
              ))}
            </div>

            {locations.map((loc, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.5 + loc.delay, type: 'spring', stiffness: 200 }}
                className="absolute"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: loc.delay,
                  }}
                  className={`absolute inset-0 rounded-full ${
                    loc.type === 'donor' ? 'bg-emerald-400' : 'bg-sky-400'
                  }`}
                  style={{ width: '60px', height: '60px', marginLeft: '-30px', marginTop: '-30px' }}
                />

                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`relative w-12 h-12 rounded-full shadow-xl flex items-center justify-center cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                    loc.type === 'donor'
                      ? 'bg-gradient-to-br from-emerald-400 to-emerald-600'
                      : 'bg-gradient-to-br from-sky-400 to-sky-600'
                  }`}
                >
                  {loc.type === 'donor' ? (
                    <Leaf className="w-6 h-6 text-white" />
                  ) : (
                    <Heart className="w-6 h-6 text-white" />
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-xl px-3 py-2 whitespace-nowrap text-sm pointer-events-none"
                >
                  <div className="font-semibold text-gray-800">
                    {loc.type === 'donor' ? 'Food Available' : 'Looking for Food'}
                  </div>
                  <div className="text-gray-600 text-xs">
                    {loc.type === 'donor' ? '5 portions' : 'Within 2 km'}
                  </div>
                </motion.div>
              </motion.div>
            ))}

            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
                transition={{ duration: 2, delay: 1 + i * 0.3 }}
              >
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{ overflow: 'visible' }}
                >
                  <motion.line
                    x1={`${locations[i].x}%`}
                    y1={`${locations[i].y}%`}
                    x2={`${locations[i + 1]?.x || 50}%`}
                    y2={`${locations[i + 1]?.y || 50}%`}
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 1 + i * 0.3 }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 2 }}
              className="absolute bottom-6 left-6 right-6 flex justify-between items-center"
            >
              <div className="backdrop-blur-xl bg-white/80 rounded-2xl px-6 py-3 shadow-xl flex items-center gap-3">
                <Navigation className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-gray-800">Live Tracking Active</span>
              </div>
              <div className="backdrop-blur-xl bg-white/80 rounded-2xl px-6 py-3 shadow-xl flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                  <span className="text-sm text-gray-700">Donors</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-sky-500 rounded-full" />
                  <span className="text-sm text-gray-700">Receivers</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
