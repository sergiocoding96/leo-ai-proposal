import React from 'react';
import { motion } from 'framer-motion';

const ScrollProgress = ({ progress }) => {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-neutral-100 z-[60]">
      <motion.div
        className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
        style={{ width: `${progress}%` }}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
};

export default ScrollProgress;
