// components/sections/Projects.jsx
import React from 'react';
import Section from '../ui/Section';
import ProjectCard from '../ui/ProjectCard';
import { PROJECTS } from '../../data/portfolioData';

/**
 * The Projects section, rendering all project cards.
 */
const ProjectsSection = () => (
  <Section id="projects" title="Featured Projects">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {PROJECTS.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
    <div className="mt-12 text-center">
      <a
        href="#"
        className="text-lg text-cyan-400 hover:text-cyan-300 font-semibold transition duration-200 border-b-2 border-cyan-400 hover:border-cyan-300 pb-0.5"
      >
        See All Projects →
      </a>
    </div>
  </Section>
);

export default ProjectsSection;