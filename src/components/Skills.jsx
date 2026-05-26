import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/resumeData';
import { SectionHeader } from './About';
import {
  SiC, SiCplusplus, SiJavascript, SiPython, SiHtml5, SiCss,
  SiReact, SiBootstrap, SiGit, SiGithub,
  SiShopify, SiMysql
} from 'react-icons/si';
import { FiCode, FiLayout, FiGlobe, FiDatabase, FiTool, FiMonitor, FiGrid } from 'react-icons/fi';

/* ===== Icon mapping for skills ===== */
const skillIcons = {
  'C': SiC,
  'C++': SiCplusplus,
  'JavaScript': SiJavascript,
  'Python': SiPython,
  'HTML5': SiHtml5,
  'CSS3': SiCss,
  'React': SiReact,
  'Bootstrap': SiBootstrap,
  'Git': SiGit,
  'GitHub': SiGithub,
  'VS Code': FiMonitor,
  'Shopify': SiShopify,
  'SQL': SiMysql,
  'Microsoft Excel': FiGrid,
};

/* Category icons */
const categoryIcons = {
  'Programming Languages': FiCode,
  'Frontend Development': FiLayout,
  'Web Technologies': FiGlobe,
  'Data Analytics': FiDatabase,
  'Tools & Platforms': FiTool,
};

/* Category accent colors */
const categoryColors = {
  'Programming Languages': 'from-blue-500 to-indigo-600',
  'Frontend Development': 'from-rose-500 to-pink-600',
  'Web Technologies': 'from-emerald-500 to-teal-600',
  'Data Analytics': 'from-amber-500 to-orange-600',
  'Tools & Platforms': 'from-violet-500 to-purple-600',
};

const categoryBg = {
  'Programming Languages': 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-500/20',
  'Frontend Development': 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-500/20',
  'Web Technologies': 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20',
  'Data Analytics': 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-500/20',
  'Tools & Platforms': 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-100 dark:border-violet-500/20',
};

/* ===== Animated progress bar ===== */
function SkillBar({ name, level, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const Icon = skillIcons[name];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="text-primary-500 dark:text-primary-400" size={16} />}
          <span className="text-sm font-medium text-dark-700 dark:text-dark-200 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
            {name}
          </span>
        </div>
        <span className="text-xs font-semibold text-dark-400 dark:text-dark-500">
          {level}%
        </span>
      </div>
      <div className="h-2 bg-dark-100 dark:bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 relative"
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-[gradient_3s_ease_infinite] bg-[length:200%_100%]" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const categories = Object.keys(skills);

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-dark-50/50 dark:bg-dark-900/50">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-100/30 dark:bg-primary-500/5 rounded-full filter blur-3xl -z-10" />

      <div className="container-custom mx-auto">
        <SectionHeader
          badge="Skills"
          title="My Tech Stack"
          subtitle="Technologies and tools I use to bring ideas to life"
        />

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, catIdx) => {
            const CatIcon = categoryIcons[category] || FiCode;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="glass-card p-6 hover-lift group"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${categoryBg[category]}`}>
                    <CatIcon size={18} />
                  </div>
                  <h3 className="font-display font-semibold text-dark-900 dark:text-white text-sm">
                    {category}
                  </h3>
                </div>

                {/* Skill bars */}
                <div className="space-y-4">
                  {skills[category].map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={i * 0.08}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
