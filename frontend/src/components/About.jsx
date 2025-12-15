import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart } from 'lucide-react';
import { mockData } from '../mock';

const About = () => {
  const { about } = mockData;

  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            About <span style={{ color: '#D4AF73' }}>Us</span>
          </h2>
          <p className="text-xl" style={{ color: '#C9A25D' }}>
            {about.title}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              {about.content}
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              {about.mission}
            </p>
            <p className="text-lg text-gray-400 leading-relaxed italic">
              We work at the intersection of technology, design, and problem-solving, crafting digital experiences that are clean, functional, and future-ready.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Purpose */}
            <div className="p-6 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg" style={{ background: '#D4AF73' }}>
                  <Target className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Our Purpose</h3>
                  <p className="text-gray-300">{about.purpose}</p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="p-6 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg" style={{ background: '#D4AF73' }}>
                  <Eye className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
                  <p className="text-gray-300">{about.vision}</p>
                </div>
              </div>
            </div>

            {/* What Defines Us */}
            <div className="p-6 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg" style={{ background: '#D4AF73' }}>
                  <Heart className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">What Defines Us</h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Engineers by discipline, creators by mindset</li>
                    <li>• Clarity, consistency, and continuous improvement</li>
                    <li>• Every challenge is an opportunity to grow</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
