import { motion } from 'framer-motion';
import { Search, MapPin, Clock, Navigation } from 'lucide-react';

export const ReceiverDashboard = ({ onBack }: { onBack: () => void }) => {
  const foodListings = [
    { id: 1, type: 'Rice & Curry', portions: 5, distance: '0.5 km', time: '10 min ago' },
    { id: 2, type: 'Fresh Vegetables', portions: 3, distance: '1.2 km', time: '25 min ago' },
    { id: 3, type: 'Bread & Butter', portions: 8, distance: '2.1 km', time: '1 hour ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50">
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              Find Food Near You
            </h1>
            <p className="text-gray-600 mt-2">Connect with donors in your area</p>
          </div>
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-white rounded-xl shadow-lg text-gray-700 font-semibold"
          >
            Back to Home
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for food type or location..."
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-sky-500 text-lg"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="backdrop-blur-xl bg-white/70 rounded-3xl p-6 border border-white/20 shadow-xl mb-8"
          style={{ height: '400px' }}
        >
          <div className="h-full bg-gradient-to-br from-sky-100 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 bg-sky-400 rounded-full"
                initial={{
                  x: Math.random() * 100 + '%',
                  y: Math.random() * 100 + '%',
                  scale: 0,
                }}
                animate={{ scale: [0, 1, 0] }}
                transition={{
                  duration: 3,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                }}
              />
            ))}
            <div className="relative z-10 text-center">
              <MapPin className="w-16 h-16 text-sky-600 mx-auto mb-4" />
              <p className="text-xl text-gray-700 font-semibold">Interactive Map View</p>
              <p className="text-gray-600">Real-time food locations near you</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Food Nearby</h2>
          {foodListings.map((listing, i) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className="backdrop-blur-xl bg-white/70 rounded-2xl p-6 border border-white/20 shadow-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{listing.type}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {listing.distance}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {listing.time}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-800">{listing.portions}</div>
                  <div className="text-sm text-gray-600">portions</div>
                </div>
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg"
                >
                  Claim Food
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-semibold text-gray-700 shadow-md"
                >
                  <Navigation className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
