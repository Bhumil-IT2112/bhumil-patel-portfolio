import React from 'react';

const Skills = ({ skills }) => {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-[#F5F5F5] mb-4">Technical Skills</h3>
      <div className="space-y-4">
        <div>
          <h4 className="text-sm text-gray-500 dark:text-[#A8A8A8] mb-2 uppercase tracking-wider">Languages</h4>
          <div className="flex flex-wrap gap-2">
            {skills.programming.map(skill => (
              <span key={skill} className="px-3 py-1 text-sm bg-gray-100 dark:bg-[rgba(255,255,255,0.05)] text-gray-700 dark:text-[#F5F5F5] rounded-full border border-gray-200 dark:border-[rgba(255,255,255,0.08)]">{skill}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm text-gray-500 dark:text-[#A8A8A8] mb-2 uppercase tracking-wider">Frameworks & Libraries</h4>
          <div className="flex flex-wrap gap-2">
            {skills.frameworks.map(skill => (
              <span key={skill} className="px-3 py-1 text-sm bg-gray-100 dark:bg-[rgba(255,255,255,0.05)] text-gray-700 dark:text-[#F5F5F5] rounded-full border border-gray-200 dark:border-[rgba(255,255,255,0.08)]">{skill}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm text-gray-500 dark:text-[#A8A8A8] mb-2 uppercase tracking-wider">Databases</h4>
          <div className="flex flex-wrap gap-2">
            {skills.databases.map(skill => (
              <span key={skill} className="px-3 py-1 text-sm bg-gray-100 dark:bg-[rgba(255,255,255,0.05)] text-gray-700 dark:text-[#F5F5F5] rounded-full border border-gray-200 dark:border-[rgba(255,255,255,0.08)]">{skill}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm text-gray-500 dark:text-[#A8A8A8] mb-2 uppercase tracking-wider">Developer Tools</h4>
          <div className="flex flex-wrap gap-2">
            {skills.tools.map(skill => (
              <span key={skill} className="px-3 py-1 text-sm bg-gray-100 dark:bg-[rgba(255,255,255,0.05)] text-gray-700 dark:text-[#F5F5F5] rounded-full border border-gray-200 dark:border-[rgba(255,255,255,0.08)]">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
