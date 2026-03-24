import React from 'react';
import { motion } from 'motion/react';
import { Heart, Coffee, BookHeart, Calendar, MessageCircleHeart, Sparkles } from 'lucide-react';

export const Navbar = () => {
  const navItems = [
    { name: 'Our Story', href: '#hero', icon: <Heart size={18} /> },
    { name: 'About Her', href: '#about', icon: <Sparkles size={18} /> },
    { name: 'Memories', href: '#memories', icon: <Coffee size={18} /> },
    { name: 'Letters', href: '#letters', icon: <BookHeart size={18} /> },
    { name: 'Journey', href: '#timeline', icon: <Calendar size={18} /> },
    { name: 'Message', href: '#contact', icon: <MessageCircleHeart size={18} /> },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-off-white/80 backdrop-blur-md border-b border-blush/20 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-2xl text-rose font-bold cursor-pointer flex items-center justify-center"
          style={{ 
            fontFamily: 'system-ui', 
            height: '32px', 
            width: 'auto' 
          }}
        >
          RIDHIMA
        </motion.div>
        
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-gray-600 hover:text-rose transition-colors flex items-center gap-1 group relative"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="md:hidden text-rose">
          <Heart fill="currentColor" />
        </div>
      </div>
    </motion.nav>
  );
};
