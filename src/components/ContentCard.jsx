import { motion, AnimatePresence } from 'framer-motion';

export default function ContentCard({ children, activeKey }) {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeKey} // ensures animation triggers when content changes
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="h-fit w-full max-w-[1440px] rounded-2xl border border-white/30 bg-white/20 p-6 text-gray-900 shadow-xl backdrop-blur-lg dark:text-gray-100"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
