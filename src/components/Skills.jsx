import React from 'react';

const SkillCategory = ({ title, skills }) => (
  <div className="animate-slideUp">
    <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">{title}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {skills.map((skill, idx) => (
        <div
          key={idx}
          className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-teal-50 dark:from-slate-800 dark:to-slate-700 rounded-lg border border-indigo-200 dark:border-slate-600 hover:shadow-lg dark:hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
        >
          <span className="text-gray-900 dark:text-white font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {skill}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default function Skills({ data }) {
  const skillCategories = [
    { title: '💻 Programming', skills: data.skills.programming },
    { title: '📊 Data Science', skills: data.skills.datascience },
    { title: '🎨 Frontend', skills: data.skills.frontend },
    { title: '🛠️ Tools & DevOps', skills: data.skills.tools.concat(data.skills.devops) },
    { title: '🧠 Soft Skills', skills: data.skills.other },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-width-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-teal-500 mx-auto"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, idx) => (
            <SkillCategory key={idx} title={category.title} skills={category.skills} />
          ))}
        </div>
      </div>
    </section>
  );
}
