import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-white dark:bg-dark-950 flex items-center justify-center"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Animated logo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-xl shadow-primary-500/30"
        >
          <span className="text-white font-display font-bold text-2xl">A</span>
        </motion.div>

        {/* Loading bar */}
        <div className="w-48 h-1 bg-dark-100 dark:bg-dark-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
          />
        </div>

        <p className="text-sm font-medium text-dark-400 dark:text-dark-500 tracking-wider uppercase">
          Loading
        </p>
      </div>
    </motion.div>
  );
}
