import React from 'react';
import { motion } from 'motion/react';
import { Heart, Coffee, MapPin, Sparkles } from 'lucide-react';

const events = [
  { date: 'May 2022', title: 'The First Hello', desc: 'Remember in 7th class? I just said the word "rabbit"', icon: <Sparkles size={20} /> },
  { date: 'March 2025', title: 'Our First Date', desc: 'That cozy hand interlocking... ik you remember that', icon: <Coffee size={20} /> },
  { date: 'Feb 2025', title: 'First Valentine', desc: 'We just gave chocolate to each other and went away like nothing happened. We blushed like crazy', icon: <MapPin size={20} /> },
  { date: 'Feb 2025', title: 'The "I Love You"', desc: 'You and I said like we already knew we are Couples', icon: <Heart size={20} />, style: { fontFamily: 'Arial' } },
];

export const Timeline = () => {
  return (
    <section id="timeline" className="py-24 px-6 bg-beige/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl text-rose mb-4">Our Journey</h2>
          <p className="text-gray-500 font-light" style={{ fontFamily: 'Courier New' }}>Kaha shuru huye kaha aagaye T-T</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blush/30" />

          <div className="space-y-12">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-1/2" />
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white border-2 border-blush rounded-full flex items-center justify-center z-10 shadow-sm">
                  <span className="text-rose">{event.icon}</span>
                </div>

                <div className={`w-1/2 p-6 ${index % 2 === 0 ? 'text-right pr-12' : 'pl-12'}`}>
                  <span className="text-xs font-bold text-rose/60 uppercase tracking-widest">{event.date}</span>
                  <h3 className="font-script text-3xl text-rose mt-1 mb-2">{event.title}</h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed" style={event.style}>{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
