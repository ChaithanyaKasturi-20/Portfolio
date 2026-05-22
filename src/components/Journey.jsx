import React from 'react';
import { motion } from 'framer-motion';

export default function Journey({ data }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-600 dark:text-indigo-400 font-semibold">My Path</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white">
            My Development Journey
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            From learning fundamentals to building production-ready applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {data.journey.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              variants={itemVariants}
              className="flex gap-6 items-start md:items-center"
            >
              {/* Timeline dot and line */}
              <div className="relative flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-teal-600 rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {milestone.icon}
                </div>
                {index < data.journey.length - 1 && (
                  <div className="w-1 h-20 bg-gradient-to-b from-indigo-600 to-teal-600 mt-4" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="flex items-baseline gap-4 mb-2">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {milestone.title}
                  </h3>
                  <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                    {milestone.year}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
