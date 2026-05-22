import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import Typewriter from './Typewriter';
import profileImg from '../assets/profile.jpg';

export default function Hero({ data }) {
  const typewriterWords = [
    "Data Scientist",
    "Software Developer",
    "DevOps Learner",
    "Problem Solver"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section id="home" className="pt-2 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 via-white to-transparent dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 min-h-screen flex items-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-200/20 dark:bg-indigo-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200/20 dark:bg-teal-500/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Tagline */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full border border-indigo-200 dark:border-indigo-800">
              <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                ✨ Welcome to my portfolio
              </span>
            </motion.div>

            {/* Name with gradient */}
            <motion.div variants={itemVariants}>
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 dark:from-indigo-400 dark:via-purple-400 dark:to-teal-400 bg-clip-text text-transparent">
                  {data.personal.name.split(" ")[0]}
                </span>
              </h1>
            </motion.div>

            {/* Typewriter effect */}
            <motion.div variants={itemVariants} className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 h-16 flex items-center">
              <span>I'm a </span>
              <span className="text-indigo-600 dark:text-indigo-400 ml-3">
                <Typewriter words={typewriterWords} speed={80} delay={2000} />
              </span>
            </motion.div>

            {/* Tagline and Mission */}
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
                "{data.personal.tagline}"
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {data.personal.mission}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2"
              >
                View My Work
                <span>→</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={data.personal.resume}
                download
                className="px-8 py-4 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200 dark:border-slate-700">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                <a href={`mailto:${data.personal.email}`} className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  {data.personal.email}
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{data.personal.location}</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4">
              <motion.a
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                href={data.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white rounded-full transition-all"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                href={data.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white rounded-full transition-all"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                href={`mailto:${data.personal.email}`}
                className="p-3 bg-gray-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white rounded-full transition-all"
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[500px] md:h-[600px] hidden md:flex items-center justify-center"
          >
            {/* Animated frame with glow */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-teal-600 rounded-3xl blur-3xl opacity-40" />
              <div className="relative w-80 h-96 rounded-3xl border-4 border-white dark:border-slate-700 shadow-2xl overflow-hidden">
                <img 
                  src={profileImg}
                  alt={data.personal.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Scroll to explore</span>
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
