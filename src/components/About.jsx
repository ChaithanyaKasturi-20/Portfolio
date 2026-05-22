import React from 'react';

export default function About({ data }) {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-teal-500 mx-auto"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left - Text Content */}
          <div className="animate-slideUp space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {data.about.intro}
            </p>
            
            <div className="space-y-3">
              <h3 className="text-2xl font-bold dark:text-white">What I'm Focused On</h3>
              <ul className="space-y-2">
                {data.about.focus.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span className="text-indigo-600 dark:text-indigo-400 text-xl">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold dark:text-white">Languages</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {data.languages.join(', ')}
              </p>
            </div>
          </div>

          {/* Right - Stats/Card */}
          <div className="animate-slideUp">
            <div className="bg-gradient-to-br from-indigo-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 p-12 rounded-2xl border border-indigo-100 dark:border-slate-700">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">2+</div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">Projects Completed</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-teal-600 dark:text-teal-400">4+</div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">Certifications</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 dark:text-purple-400">10+</div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">Skills</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-pink-600 dark:text-pink-400">2027</div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">Graduation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
