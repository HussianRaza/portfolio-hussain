// components/ui/ProjectCard.jsx
import React from 'react';
import MockIcon from './MockIcon';

/**
 * Reusable card for displaying a single project's details.
 */
const ProjectCard = ({ project }) => (
  <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl transition duration-500 transform hover:scale-[1.02] hover:shadow-cyan-500/20 flex flex-col h-full">
    <div className="p-6 flex-grow">
      <MockIcon name="Code" className="w-8 h-8 text-cyan-400 mb-4" />
      <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
      <p className="text-gray-400 text-base">{project.description}</p>
    </div>
    <div className="p-6 pt-0">
      <div className="flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <span
            key={tag}
            className="text-xs font-medium bg-gray-700 text-cyan-400 px-3 py-1 rounded-full border border-cyan-800"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectCard;