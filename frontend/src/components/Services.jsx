import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Code, CreditCard, FileText, Layout, Sparkles } from 'lucide-react';
import { mockData } from '../mock';

const iconMap = {
  Palette,
  Code,
  CreditCard,
  FileText,
  Layout,
  Sparkles
};

const Services = () => {
  const { services } = mockData;

  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            What We <span style={{ color: '#D4AF73' }}>Offer</span>
          </h2>
          <p className="text-xl text-gray-400">
            Designing & Building Websites That Stand Out
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-8 rounded-2xl border transition-all duration-300 cursor-pointer"
                style={{ 
                  borderColor: '#D4AF73',
                  background: 'rgba(212, 175, 115, 0.03)'
                }}
              >
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ background: '#D4AF73' }}>
                    <Icon className="w-8 h-8 text-black" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-8">
            Why Choose <span style={{ color: '#D4AF73' }}>Us?</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              'Clean and modern designs',
              'Attention to detail',
              'Client-focused approach',
              'On-time delivery',
              'Continuous learning mindset'
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 rounded-lg border" style={{ borderColor: '#D4AF73' }}
              >
                <p className="text-white font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
