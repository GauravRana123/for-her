import React from 'react';
import { motion } from 'motion/react';

const memories = [
  { id: 1, title: 'OUR FIRST VIDEO CALL', date: 'August 2025', img: 'https://i.ibb.co/fdvgDkN8/486448013-637684915913680-1220484290803581484-n.png' },
  { id: 2, title: 'OUR FIRST DATE', date: 'MARCH 2025', img: 'https://i.ibb.co/mVm826m0/Copy-of-482768559-615850811421867-7399237538845718093-n.jpg' },
  { id: 3, title: 'PARK ROMANCE', date: 'FEBRUARY-MARCH 2025', img: 'https://i.ibb.co/G4qMbNdj/20260227-090600.jpg' },
  { id: 4, title: 'OUR FIRST TRIP', date: 'NOVEMBER 2025', img: 'https://i.ibb.co/m5BpMSqx/585188312-1164522545813636-8312955864615935222-n.jpg' },
  { id: 5, title: 'OUR FIRST TIME MINECRAFT', date: 'MARCH 2025', img: 'https://i.ibb.co/WWts9yTK/2025-02-02-18-59-14.png' },
  { id: 6, title: 'First time changing dress', date: 'JANUARY 2026 [MY LOVELY PRINCESS]', img: 'https://i.ibb.co/RTCq0NzY/605128083-1412246560260203-6770325074012144634-n.png' },
];

export const Memories = () => {
  return (
    <section id="memories" className="py-24 px-6 bg-beige/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-5xl text-rose mb-4">Our Memories</h2>
          <p className="text-gray-500 font-light">Small moments that became our biggest treasures.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer shadow-md"
            >
              <img 
                src={memory.img} 
                alt={memory.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-rose/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6 backdrop-blur-[2px]">
                <h3 className="font-script text-3xl mb-1">{memory.title}</h3>
                <p className="text-sm font-light tracking-widest uppercase">{memory.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
