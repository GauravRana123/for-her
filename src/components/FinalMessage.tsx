import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Heart, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FinalMessage = () => {
  const [sent, setSent] = useState(false);

  const handleSendLove = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-t from-blush/20 to-off-white">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-script text-5xl text-rose mb-8">Thank you so much for everything</h2>
          
          <div className="bg-white p-12 rounded-[40px] shadow-xl shadow-rose/5 border border-blush/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-rose/10" />
            
            <p className="text-xl text-gray-600 leading-relaxed mb-10 font-light italic">
              "Bas pluto se dur rahio mai tun tun se dur rahunga"
            </p>

            <div className="flex flex-col items-center gap-6">
              <div className="relative inline-block">
                <motion.button
                  onClick={handleSendLove}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-rose text-white px-10 py-4 rounded-full font-medium flex items-center gap-3 shadow-lg shadow-rose/20"
                >
                  {sent ? 'Love Sent!' : 'Send Love 💌'}
                  <Send size={18} className={sent ? 'hidden' : ''} />
                </motion.button>

                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, y: 0 }}
                      animate={{ opacity: 1, y: -100 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-0 left-1/2 transform -translate-x-1/2 pointer-events-none"
                    >
                      <div className="flex gap-2">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{ 
                              x: Math.random() * 100 - 50,
                              y: -100 - Math.random() * 100,
                              scale: [1, 1.5, 0]
                            }}
                            transition={{ duration: 1.5 }}
                            className="text-rose text-2xl"
                          >
                            ❤️
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link 
                to="/messages" 
                className="inline-flex items-center gap-2 text-rose/60 hover:text-rose transition-colors font-medium text-sm tracking-widest uppercase group"
              >
                <MessageCircle size={16} className="group-hover:scale-110 transition-transform" />
                Special gift
              </Link>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="flex gap-6 text-rose/40">
              <Heart size={20} />
              <Heart size={20} fill="currentColor" />
              <Heart size={20} />
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-[0.3em]">Made with love for you</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
