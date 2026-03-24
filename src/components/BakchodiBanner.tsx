import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Video } from 'lucide-react';

export const BakchodiBanner = () => {
  return (
    <motion.a
      href="https://jumpshare.com/s/L1I7dRjTjCkk1zl4GZsQ"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ backgroundColor: '#fecdd3' }}
      className="block w-full bg-rose/10 py-3 px-6 text-center transition-colors cursor-pointer border-b border-rose/20 mt-16 md:mt-20"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-rose font-medium">
        <Video size={18} />
        <span className="tracking-wide uppercase text-xs sm:text-sm">our bakchodi</span>
        <ExternalLink size={14} className="opacity-60" />
      </div>
    </motion.a>
  );
};
