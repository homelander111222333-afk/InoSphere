import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { mockData } from '../mock';
import { Button } from './ui/button';

const Projects = () => {
  const { projects } = mockData;

  const getCategoryColor = (category) => {
    const colors = {
      'IoT': '#D4AF73',
      'Design': '#C9A25D',
      'Web': '#B8975A'
    };
    return colors[category] || '#D4AF73';
  };

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured <span style={{ color: '#D4AF73' }}>Projects</span>
          </h2>
          <p className="text-xl text-gray-400">
            Showcasing our best work and innovations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group rounded-2xl overflow-hidden border transition-all duration-300"
              style={{ borderColor: '#D4AF73', background: 'rgba(212, 175, 115, 0.03)' }}
            >
              {/* Project Image Placeholder */}
              <div className="relative h-64 overflow-hidden" style={{ background: `linear-gradient(135deg, ${getCategoryColor(project.category)}20, #00000040)` }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold opacity-20" style={{ color: getCategoryColor(project.category) }}>
                    {project.category}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-black" style={{ background: getCategoryColor(project.category) }}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-opacity-80 transition-all">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 rounded-full border" style={{ borderColor: '#D4AF73', color: '#D4AF73' }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  className="text-sm font-semibold transition-all duration-300 p-0 h-auto"
                  style={{ color: '#D4AF73' }}
                >
                  Know More
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
