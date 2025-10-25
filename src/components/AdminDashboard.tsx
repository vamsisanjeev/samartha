import { motion } from 'framer-motion';
import { Users, Package, TrendingUp, Award, CheckCircle, AlertCircle } from 'lucide-react';

export const AdminDashboard = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Manage and monitor the food sharing network</p>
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

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Users, label: 'Total Users', value: '1,234', change: '+12%', color: 'purple' },
            { icon: Package, label: 'Food Posts', value: '567', change: '+8%', color: 'pink' },
            { icon: TrendingUp, label: 'Success Rate', value: '94%', change: '+2%', color: 'blue' },
            { icon: Award, label: 'Active Donors', value: '423', change: '+15%', color: 'emerald' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="backdrop-blur-xl bg-white/70 rounded-3xl p-6 border border-white/20 shadow-xl"
            >
              <div
                className="inline-block p-4 rounded-2xl mb-4"
                style={{
                  background:
                    stat.color === 'purple'
                      ? 'linear-gradient(135deg, #a855f7, #9333ea)'
                      : stat.color === 'pink'
                      ? 'linear-gradient(135deg, #ec4899, #db2777)'
                      : stat.color === 'blue'
                      ? 'linear-gradient(135deg, #60a5fa, #3b82f6)'
                      : 'linear-gradient(135deg, #34d399, #10b981)',
                }}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="flex justify-between items-center">
                <div className="text-gray-600">{stat.label}</div>
                <div className="text-emerald-600 text-sm font-semibold">{stat.change}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-emerald-500" />
              Recent Verifications
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md"
                >
                  <div>
                    <div className="font-semibold text-gray-800">Donor #{1000 + item}</div>
                    <div className="text-sm text-gray-600">Verification pending</div>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-emerald-500 text-white rounded-lg font-semibold"
                    >
                      Approve
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold"
                    >
                      Reject
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-amber-500" />
              Pending Reports
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md"
                >
                  <div>
                    <div className="font-semibold text-gray-800">Report #{2000 + item}</div>
                    <div className="text-sm text-gray-600">Issue type: Quality concern</div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-amber-500 text-white rounded-lg font-semibold"
                  >
                    Review
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="backdrop-blur-xl bg-white/70 rounded-3xl p-8 border border-white/20 shadow-xl"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Activity Chart</h2>
          <div className="h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <p className="text-xl text-gray-700 font-semibold">Analytics Dashboard</p>
              <p className="text-gray-600">Real-time platform statistics</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
