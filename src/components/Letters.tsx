import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, Mail } from 'lucide-react';

const letters = [
  { 
    id: 1, 
    title: 'A Morning Thought', 
    excerpt: 'I woke up everyday thinking about how we will lock our hands...',
    content: 'I woke up everyday thinking about how we will lock our hands. I question myself if i really would be able to meet you at the water taps during last periods(KAASH ARVITA MAM KA PERIOD NA HO)',
    signature: '.'
  },
  { 
    id: 2, 
    title: 'The Little Things', 
    excerpt: 'I still remember when we used to get "naaraz"...',
    content: 'I still remember when we used to get "naaraz" when we did not get the chance to meet. hamn dono itne naaraz ho jaate the like i still remember the wordings- tu chale jaa abh mai kabhi water taps k paas nahi aaunga/aaungi.',
    signature: '.'
  },
  { 
    id: 3, 
    title: 'To the Future', 
    excerpt: 'I cannot wait to see us go on dates...',
    content: 'I cannot wait to see us go on dates but life is so brutal that it had to change its path. You are going to medical and I am going to non medical yet it\'s still blessing that I got you as my girlfriend and ik my future will be beautiful because you will live in it',
    signature: '.'
  }
];

export const Letters = () => {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="letters" className="py-24 px-6 bg-off-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl text-rose mb-4">Special Messages</h2>
          <p className="text-gray-500 font-light">Letters from my heart to yours.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {letters.map((letter) => (
            <div 
              key={letter.id} 
              className="relative h-[400px] perspective-1000 cursor-pointer"
              onClick={() => setFlipped(flipped === letter.id ? null : letter.id)}
            >
              <motion.div
                animate={{ rotateY: flipped === letter.id ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                className="w-full h-full relative preserve-3d"
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-lg border border-blush/20 p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-blush/10 rounded-full flex items-center justify-center mb-6">
                    <Mail className="text-rose" size={32} />
                  </div>
                  <h3 className="font-script text-3xl text-rose mb-4">{letter.title}</h3>
                  <p className="text-gray-400 italic font-light">"{letter.excerpt}"</p>
                  <p className="mt-8 text-xs text-rose font-medium uppercase tracking-widest">Click to open</p>
                </div>

                {/* Back */}
                <div 
                  className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-lg border border-blush/20 p-8 flex flex-col items-center justify-center text-center rotate-y-180 letter-paper"
                >
                  <MailOpen className="text-rose/40 mb-4" size={24} />
                  <p className="font-handwritten text-xl text-gray-700 leading-relaxed">
                    {letter.content}
                  </p>
                  <p className="mt-6 font-script text-2xl text-rose">{letter.signature}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </section>
  );
};
