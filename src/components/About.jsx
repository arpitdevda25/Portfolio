import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiCalendar, FiAward, FiTarget } from 'react-icons/fi';
import { aboutMe, education, stats } from '../data/resumeData';
import { useEffect, useState } from 'react';

/* ===== Animated counter component ===== */
function AnimatedCounter({ value, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ===== Section header reusable component ===== */
function SectionHeader({ badge, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-4 border border-primary-100 dark:border-primary-500/20"
      >
        {badge}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="section-heading"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="section-subheading"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export { SectionHeader };

export default function About() {
  const edu = education[0];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/40 dark:bg-primary-500/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-100/40 dark:bg-accent-500/5 rounded-full filter blur-3xl -z-10" />

      <div className="container-custom mx-auto">
        <SectionHeader
          badge="About Me"
          title="Get to Know Me"
          subtitle="A passionate developer focused on building impactful digital experiences"
        />

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: About text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Summary card */}
            <div className="glass-card p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <FiTarget size={20} />
                </div>
                <h3 className="text-lg font-display font-semibold text-dark-900 dark:text-white">
                  Who I Am
                </h3>
              </div>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                {aboutMe.summary}
              </p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                {aboutMe.objective}
              </p>
            </div>

            {/* Interests */}
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-lg font-display font-semibold text-dark-900 dark:text-white mb-4">
                My Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {aboutMe.interests.map((interest, i) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="px-4 py-2 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium border border-primary-100 dark:border-primary-500/20 hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-colors cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Education + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Education card */}
            <div className="glass-card p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-500/10 flex items-center justify-center text-accent-500">
                  <FiAward size={20} />
                </div>
                <h3 className="text-lg font-display font-semibold text-dark-900 dark:text-white">
                  Education
                </h3>
              </div>

              <div className="relative pl-6 border-l-2 border-primary-200 dark:border-primary-500/30">
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-dark-800 shadow" />
                <div>
                  <h4 className="text-lg font-semibold text-dark-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mt-1">
                    {edu.institution}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-dark-500 dark:text-dark-400">
                    <span className="flex items-center gap-1.5">
                      <FiMapPin size={14} />
                      {edu.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiCalendar size={14} />
                      {edu.period}
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="inline-flex px-3 py-1 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-semibold border border-green-100 dark:border-green-500/20">
                      {edu.gpa}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5 text-center hover-lift"
                >
                  <div className="text-3xl md:text-4xl font-display font-bold gradient-text mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-dark-500 dark:text-dark-400 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
