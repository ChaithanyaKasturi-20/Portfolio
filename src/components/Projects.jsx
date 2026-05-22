import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="h-full"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className="relative h-full bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-slate-700 transition-all duration-500">
        
        {/* Front */}
        <div className={`p-8 h-full flex flex-col justify-between transition-all duration-500 ${isFlipped ? 'opacity-0 invisible' : 'opacity-100 visible'}`}>
          <div>
            <div className="text-6xl mb-4">{project.image}</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{project.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{project.description}</p>
          </div>
          
          {/* Metrics if available */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-3 mb-4 pt-4 border-t border-gray-200 dark:border-slate-700">
              {Object.entries(project.metrics).map(([key, value]) => (
                <div key={key} className="text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{key}</p>
                  <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{value}</p>
                </div>
              ))}
            </div>
          )}
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-sm rounded-full font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Back */}
        <div className={`p-8 h-full flex flex-col justify-between absolute inset-0 bg-gradient-to-br from-indigo-600 to-teal-500 transition-all duration-500 ${isFlipped ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div>
            <h4 className="text-2xl font-bold text-white mb-4">Project Details</h4>
            <p className="text-white text-lg leading-relaxed">{project.fullDescription}</p>
          </div>
          
          {/* Links */}
          <div className="flex gap-3">
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-3 bg-white/20 text-white rounded-lg border border-white/30 hover:bg-white/30 transition-all flex items-center justify-center gap-2 font-semibold"
            >
              <Github size={18} />
              GitHub
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-3 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2 font-semibold"
            >
              <ExternalLink size={18} />
              Demo
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects({ data }) {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Featured Projects</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Building amazing solutions with modern technologies</p>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-teal-500 mx-auto mt-4"></div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {data.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
