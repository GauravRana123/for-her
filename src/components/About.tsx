import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-off-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <h2 className="font-script text-5xl text-rose mb-6">About Her</h2>
          <p className="text-lg leading-relaxed mb-6 border-l-4 pl-4" style={{ color: '#654a4a', borderColor: '#ff0000', fontFamily: 'Verdana' }}>
            She is very nakhrebaaz ladki, very jealous feel karvaane waali ladki and someone who i truly devote everything.<br /><br />
            Not just that, she pushed me towards my goals. I still remember I used to get very jealous when showed me her writing practice on her notebook, that was the moment I started hardworking a lot. She is not just motivator but someone who shows positive vibes when I am around her. I truly laugh when we stay irl.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg" style={{ fontFamily: 'Verdana' }}>
            Remember our first date?<br />
            Well, I do. Your friends had completely ruined the mood, but I remember when Aadi made me extend my hand, and for the first time, I held your hand.<br /><br />
            Do you remember that first chocolate? I had said we should keep it in a museum. And I still remember how you and I used to play truth and dare. I also remember Shreyan Kohli and Riya’s jealous moments.
          </p>
          
          <div className="mt-8 flex gap-4">
            <div className="bg-blush/20 px-4 py-2 rounded-lg text-rose font-medium text-sm">nakhrebaaz</div>
            <div className="bg-lavender/20 px-4 py-2 rounded-lg text-rose font-medium text-sm">pookie cookie</div>
            <div className="bg-beige/40 px-4 py-2 rounded-lg text-rose font-medium text-sm">Number 1 gadhi</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="polaroid">
            <img 
              src="https://i.ibb.co/1JXPmFkP/613652522-672194472549296-7976438475345808467-n.jpg" 
              alt="Her" 
              className="w-full h-[400px] object-cover mb-4"
              referrerPolicy="no-referrer"
            />
            <p className="font-handwritten text-2xl text-center text-gray-500">The most beautiful soul...</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
