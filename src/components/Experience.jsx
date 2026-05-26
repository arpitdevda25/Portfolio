import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar, FiAward, FiChevronRight } from 'react-icons/fi';
import { experience, certifications } from '../data/resumeData';
import { SectionHeader } from './About';

/* ===== Experience Card ===== */
function ExperienceCard({ exp, index }) {
  const isEntrepreneurial = exp.type === 'Entrepreneurial';
  const accentColor = isEntrepreneurial
    ? 'from-amber-500 to-orange-600'
    : 'from-primary-500 to-indigo-600';
  const badgeColor = isEntrepreneurial
    ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/20'
    : 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border-primary-200 dark:border-primary-500/20';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass-card p-6 md:p-8 hover-lift relative overflow-hidden"
    >
      {/* Accent bar */}
      <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${accentColor}`} />

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div>
          {/* Type badge */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border mb-3 ${badgeColor}`}>
            <FiBriefcase size={12} />
            {exp.type}
          </span>

          <h3 className="text-xl font-display font-bold text-dark-900 dark:text-white">
            {exp.role}
          </h3>
          <p className="text-primary-600 dark:text-primary-400 font-semibold mt-1">
            {exp.company}
          </p>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-3 md:flex-col md:items-end text-sm text-dark-500 dark:text-dark-400">
          <span className="flex items-center gap-1.5">
            <FiCalendar size={14} />
            {exp.period}
          </span>
          <span className="flex items-center gap-1.5">
            <FiMapPin size={14} />
            {exp.location}
          </span>
        </div>
      </div>

      {/* Bullet points */}
      <ul className="space-y-3">
        {exp.points.map((point, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.08 }}
            className="flex items-start gap-3 text-sm text-dark-600 dark:text-dark-300 leading-relaxed"
          >
            <FiChevronRight className="text-primary-500 mt-1 flex-shrink-0" size={14} />
            <span>{point}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ===== Certification Card ===== */
function CertificationCard({ cert, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-5 flex items-center gap-4 hover-lift"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-primary-500/25">
        <FiAward size={22} />
      </div>
      <div>
        <h4 className="font-semibold text-dark-900 dark:text-white text-sm">
          {cert.title}
        </h4>
        <p className="text-dark-500 dark:text-dark-400 text-xs mt-1">
          {cert.issuer} · {cert.date}
        </p>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-dark-50/50 dark:bg-dark-900/50">
      {/* Background decoration */}
      <div className="absolute top-1/3 -right-40 w-80 h-80 bg-primary-100/30 dark:bg-primary-500/5 rounded-full filter blur-3xl -z-10" />

      <div className="container-custom mx-auto">
        <SectionHeader
          badge="Experience"
          title="Work & Achievements"
          subtitle="My professional journey and notable accomplishments"
        />

        {/* Experience cards */}
        <div className="max-w-4xl mx-auto space-y-6 mb-12">
          {experience.map((exp, index) => (
            <ExperienceCard key={exp.company} exp={exp} index={index} />
          ))}
        </div>

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl font-display font-bold text-dark-900 dark:text-white text-center mb-6"
            >
              Certifications
            </motion.h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, i) => (
                <CertificationCard key={cert.title} cert={cert} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
