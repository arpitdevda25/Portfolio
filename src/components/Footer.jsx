import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../data/resumeData';
import { useState, useEffect } from 'react';

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl bg-primary-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-colors"
      aria-label="Back to top"
    >
      <FiArrowUp size={20} />
    </motion.button>
  );
}

export { BackToTop };

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <footer className="relative bg-dark-50 dark:bg-dark-900 border-t border-dark-100 dark:border-dark-800">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-display font-bold text-lg shadow-lg shadow-primary-500/25">A</div>
            <div>
              <p className="font-display font-bold text-dark-900 dark:text-white">{personalInfo.name}</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">{personalInfo.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} className="w-10 h-10 rounded-xl bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-500 dark:text-dark-400 hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 dark:hover:text-white transition-all duration-300" aria-label={label}><Icon size={18} /></motion.a>
            ))}
          </div>
        </div>
        <div className="border-t border-dark-200 dark:border-dark-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-dark-500 dark:text-dark-400">
            <p className="flex items-center gap-1">© {currentYear} {personalInfo.name}. Built with <FiHeart className="text-red-500 mx-1" size={14} /> using React</p>
            <p className="text-xs">Designed & Developed by {personalInfo.name}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
