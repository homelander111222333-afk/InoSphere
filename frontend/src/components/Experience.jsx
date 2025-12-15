import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { mockData } from '../mock';

const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState('0');
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const isPercentage = end.includes('%');
    const isPlus = end.includes('+');
    const numericValue = parseInt(end.replace(/[^0-9]/g, ''));

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const currentValue = Math.floor(percentage * numericValue);
      let displayValue = currentValue.toString();
      
      if (isPlus) displayValue += '+';
      if (isPercentage) displayValue += '%';
      
      setCount(displayValue);

      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={countRef}>{count}</span>;
};

const Experience = () => {
  const { stats } = mockData;

  return (
    <section id="experience" className="py-20" style={{ background: '#0a0a0a' }}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Experience & <span style={{ color: '#D4AF73' }}>Stats</span>
          </h2>
          <p className="text-xl text-gray-400">
            Numbers that speak for themselves
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-8 rounded-2xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}
            >
              <div className="text-5xl font-bold mb-4" style={{ color: '#D4AF73' }}>
                <CountUp end={stat.number} />
              </div>
              <p className="text-gray-300 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="p-12 rounded-3xl border" style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.05)' }}>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Have an idea or need a website?
            </h3>
            <p className="text-xl text-gray-400 mb-8">
              Let's turn it into something professional.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full text-lg font-semibold text-black transition-all duration-300"
                style={{ background: '#D4AF73' }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start a Project
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full text-lg font-semibold border transition-all duration-300"
                style={{ borderColor: '#D4AF73', color: '#D4AF73' }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Me
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
