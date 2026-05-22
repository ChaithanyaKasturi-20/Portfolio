import React from 'react';

export default function Education({ data }) {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Education & Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-teal-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Education Timeline */}
          <div className="animate-slideUp">
            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Education</h3>
            <div className="space-y-6">
              {data.education.map((edu, idx) => (
                <div key={idx} className="relative pl-8 pb-6 border-l-2 border-indigo-600 dark:border-indigo-400">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-indigo-600 dark:bg-indigo-400 rounded-full -translate-x-[11px]"></div>
                  
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 card-hover">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h4>
                        <p className="text-indigo-600 dark:text-indigo-400 font-semibold">{edu.field}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">{edu.institution}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">CGPA: {edu.cgpa}</span>
                      <span className="px-2 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-xs rounded font-semibold">
                        {edu.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="animate-slideUp">
            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Certifications</h3>
            <div className="space-y-4">
              {data.certifications.map((cert, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 card-hover">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{cert.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">{cert.title}</h4>
                      <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm">{cert.issuer}</p>
                      {cert.details && (
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{cert.details}</p>
                      )}
                      <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">{cert.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
