import React from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Twitter, Heart } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const { company, social } = mockData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12" style={{ background: '#0a0a0a' }}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl font-bold" style={{ color: '#D4AF73' }}>
                {company.logo}
              </div>
              <div>
                <div className="text-xl font-bold text-white tracking-wide">
                  {company.name}
                </div>
                <div className="text-xs tracking-wider" style={{ color: '#C9A25D' }}>
                  {company.tagline}
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Where curiosity turns into creation. Building the future, one project at a time.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['About', 'Services', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-400 hover:text-[#D4AF73] transition-colors duration-300 text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Connect With Us</h3>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg transition-colors duration-300"
                style={{ background: '#D4AF73' }}
              >
                <Instagram className="w-5 h-5 text-black" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg transition-colors duration-300"
                style={{ background: '#D4AF73' }}
              >
                <Github className="w-5 h-5 text-black" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg transition-colors duration-300"
                style={{ background: '#D4AF73' }}
              >
                <Linkedin className="w-5 h-5 text-black" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href={social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg transition-colors duration-300"
                style={{ background: '#D4AF73' }}
              >
                <Twitter className="w-5 h-5 text-black" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-8" style={{ borderColor: '#D4AF73' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} {company.name}. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4" style={{ color: '#D4AF73' }} fill="#D4AF73" /> by {company.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
