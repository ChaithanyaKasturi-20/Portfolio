import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function CurrentlyLearning({ data }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-50 to-teal-50 dark:from-slate-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-6"
        >
          <Zap className="w-8 h-8 text-yellow-500" />
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Currently Learning
          </h3>
        </motion.div>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          I'm always expanding my skillset and staying updated with industry trends
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {data.personal.currentlyLearning.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-xl bg-white dark:bg-slate-800 p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-3">
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    In Progress
                  </span>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {skill}
                </h4>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '65%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="h-full bg-gradient-to-r from-indigo-600 to-teal-600"
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">65%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
