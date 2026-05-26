import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder, FiChevronRight } from 'react-icons/fi';
import { SiHtml5, SiCss, SiJavascript } from 'react-icons/si';
import { projects, personalInfo } from '../data/resumeData';
import { SectionHeader } from './About';

/* Tech stack icon mapping */
const techIcons = {
  'HTML': SiHtml5,
  'CSS': SiCss,
  'JavaScript': SiJavascript,
};

/* Tech stack color mapping */
const techColors = {
  'HTML': 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-500/20',
  'CSS': 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20',
  'JavaScript': 'bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-500/20',
  'REST API': 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border-green-200 dark:border-green-500/20',
};

/* ===== Individual Project Card ===== */
function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  // Generate gradient backgrounds for project headers
  const gradients = [
    'from-primary-500 via-primary-600 to-indigo-700',
    'from-accent-500 via-teal-600 to-emerald-700',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group glass-card overflow-hidden hover-lift"
    >
      {/* Project banner */}
      <div className={`relative h-48 bg-gradient-to-br ${gradients[index % gradients.length]} p-6 flex items-end overflow-hidden`}>
        {/* Decorative elements */}
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full border-2 border-white/10 group-hover:scale-125 transition-transform duration-700" />
        <div className="absolute top-8 right-8 w-12 h-12 rounded-full border-2 border-white/10 group-hover:scale-150 transition-transform duration-700" />
        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500" />

        {/* Floating code icon */}
        <motion.div
          animate={isHovered ? { y: -5, rotate: 5 } : { y: 0, rotate: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-6 left-6 w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center"
        >
          <FiFolder className="text-white" size={22} />
        </motion.div>

        {/* Project number */}
        <span className="absolute top-6 right-6 text-white/20 text-6xl font-display font-bold">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Title overlay */}
        <div className="relative z-10">
          <h3 className="text-2xl font-display font-bold text-white">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        {/* Description */}
        <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Features list */}
        <div className="space-y-2 mb-5">
          {project.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="flex items-start gap-2 text-sm text-dark-500 dark:text-dark-400"
            >
              <FiChevronRight className="text-primary-500 mt-0.5 flex-shrink-0" size={14} />
              <span>{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* Tech stack badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => {
            const Icon = techIcons[tech];
            return (
              <span
                key={tech}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  techColors[tech] || 'bg-dark-50 dark:bg-dark-800 text-dark-600 dark:text-dark-300 border-dark-200 dark:border-dark-700'
                }`}
              >
                {Icon && <Icon size={12} />}
                {tech}
              </span>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-primary-500/25"
          >
            <FiGithub size={16} />
            View Repository
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent-100/40 dark:bg-accent-500/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-100/40 dark:bg-primary-500/5 rounded-full filter blur-3xl -z-10" />

      <div className="container-custom mx-auto">
        <SectionHeader
          badge="Projects"
          title="Featured Work"
          subtitle="Real-world projects that showcase my skills and problem-solving abilities"
        />

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* CTA to GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FiGithub size={18} />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
