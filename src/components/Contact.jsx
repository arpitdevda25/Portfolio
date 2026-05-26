import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { personalInfo } from '../data/resumeData';
import { SectionHeader } from './About';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Enter a valid email';
    }
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    // In production, integrate with EmailJS or a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: FiMapPin, label: 'Location', value: personalInfo.location, href: null },
  ];

  const socialLinks = [
    { icon: FiGithub, label: 'GitHub', href: personalInfo.github },
    { icon: FiLinkedin, label: 'LinkedIn', href: personalInfo.linkedin },
    { icon: FiMail, label: 'Email', href: `mailto:${personalInfo.email}` },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-100/30 dark:bg-primary-500/5 rounded-full filter blur-3xl -z-10" />

      <div className="container-custom mx-auto">
        <SectionHeader
          badge="Contact"
          title="Let's Connect"
          subtitle="Have a project in mind or want to collaborate? Let's talk!"
        />

        <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 flex items-center gap-4 hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-xs font-medium text-dark-400 dark:text-dark-500 uppercase tracking-wider">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="text-sm font-semibold text-dark-800 dark:text-dark-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-dark-800 dark:text-dark-200">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social links */}
            <div className="pt-4">
              <p className="text-sm font-medium text-dark-500 dark:text-dark-400 mb-3">
                Find me online
              </p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-xl bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-500 dark:text-dark-400 hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 dark:hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-primary-500/25"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-6 md:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center text-green-500 mb-4">
                    <FiCheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-dark-900 dark:text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-dark-500 dark:text-dark-400 text-sm">
                    Thank you for reaching out. I'll get back to you soon!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name & Email row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-800/50 border ${
                          errors.name ? 'border-red-400 dark:border-red-500' : 'border-dark-200 dark:border-dark-700'
                        } text-dark-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all placeholder-dark-400 dark:placeholder-dark-500`}
                        placeholder="Arpit Devda"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                          <FiAlertCircle size={12} /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-800/50 border ${
                          errors.email ? 'border-red-400 dark:border-red-500' : 'border-dark-200 dark:border-dark-700'
                        } text-dark-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all placeholder-dark-400 dark:placeholder-dark-500`}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                          <FiAlertCircle size={12} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-800/50 border border-dark-200 dark:border-dark-700 text-dark-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all placeholder-dark-400 dark:placeholder-dark-500"
                      placeholder="Project Collaboration"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-800/50 border ${
                        errors.message ? 'border-red-400 dark:border-red-500' : 'border-dark-200 dark:border-dark-700'
                      } text-dark-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 outline-none transition-all resize-none placeholder-dark-400 dark:placeholder-dark-500`}
                      placeholder="Tell me about your project or opportunity..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <FiAlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary justify-center py-3.5"
                  >
                    <FiSend size={18} />
                    Send Message
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
