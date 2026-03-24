import React from 'react';
import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-blush/30 to-beige/20">
      <div className="text-center z-10 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block mb-6"
          >
            <Coffee size={64} className="text-rose opacity-80" />
          </motion.div>
          
          <h1 className="font-script text-6xl md:text-8xl text-rose mb-4 drop-shadow-sm">
            For You ❤️
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 font-light tracking-wide">
            "Ridhima isn’t just someone I love—she’s the quiet magic in my ordinary days, the reason even my simplest moments feel like they belong in a beautiful story."
          </p>
          
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-rose text-white px-8 py-3 rounded-full font-medium shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all"
          >
            Explore Our Story
          </motion.a>
        </motion.div>
      </div>

      {/* Decorative Doodles */}
      <div className="absolute top-1/4 left-10 opacity-20 hidden lg:block">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-rose">
          <path d="M10 50 Q 25 25, 50 50 T 90 50" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-1/4 right-10 opacity-20 hidden lg:block">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-rose">
          <path d="M20 20 L 80 80 M 80 20 L 20 80" strokeWidth="2" />
          <path d="M50 10 A 10 10 0 0 1 50 90" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
};
