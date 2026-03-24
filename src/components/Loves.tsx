import React from 'react';
import { motion } from 'motion/react';
import { Heart, Star, Flower, Sun, Moon, Music } from 'lucide-react';

const loves = [
  { icon: <Heart className="text-rose" />, text: 'Your brown bright eyes with long eyelashes' },
  { icon: <Star className="text-rose" />, text: 'Your braces ofc' },
  { icon: <Flower className="text-rose" />, text: 'Your never ending aankho par reflection when we used to video call' },
  { icon: <Sun className="text-rose" />, text: 'The hugs which provide infinite warmth' },
  { icon: <Moon className="text-rose" />, text: 'Ek dusre ko khush karvaane k liye video calls at night' },
  { icon: <Music className="text-rose" />, text: 'Calls ke beech mei teri humming', style: { fontFamily: 'Georgia' } },
];

export const Loves = () => {
  return (
    <section className="py-24 px-6 bg-off-white overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl text-rose mb-4">Things I Love About You</h2>
          <p className="text-gray-500 font-light">A never-ending list of reasons why you are special.</p>
        </div>

        <div className="grid gap-6">
          {loves.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-blush/10 flex items-center gap-6 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blush/10 rounded-full flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <p className="text-gray-600 font-light italic" style={item.style}>"{item.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
