import React from 'react';
import { motion } from 'framer-motion';
import { mockData } from '../mock';

const Skills = () => {
  const { skills } = mockData;

  return (
    <section id="skills" className="py-20" style={{ background: '#0a0a0a' }}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Skills & <span style={{ color: '#D4AF73' }}>Tech Stack</span>
          </h2>
          <p className="text-xl text-gray-400">
            Technologies and tools we work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Design Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ color: '#D4AF73' }}>
              Design
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.design.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 rounded-full text-sm font-medium text-black"
                  style={{ background: '#D4AF73' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Web Development Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-8 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ color: '#D4AF73' }}>
              Web Development
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.web.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 rounded-full text-sm font-medium text-black"
                  style={{ background: '#D4AF73' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ color: '#D4AF73' }}>
              Tools
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.tools.map((tool, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 rounded-full text-sm font-medium text-black"
                  style={{ background: '#D4AF73' }}
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
