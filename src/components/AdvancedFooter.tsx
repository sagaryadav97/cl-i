import { motion } from 'framer-motion';

const footerLinks = {
  divisions: [
    { name: 'Tech Hub', href: '#1' },
    { name: 'AI Gency', href: '#2' },
    { name: 'Academy', href: '#3' },
    { name: 'Product Hub', href: '#4' },
  ],
  company: [
    { name: 'About Us', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Press Kit', href: '#' },
  ],
  resources: [
    { name: 'Documentation', href: '#' },
    { name: 'API Reference', href: '#' },
    { name: 'Community', href: '#' },
    { name: 'Support', href: '#' },
  ],
};

const socialLinks = [
  { name: 'GitHub', icon: '💻', href: '#', color: '#333' },
  { name: 'LinkedIn', icon: '💼', href: '#', color: '#0077b5' },
  { name: 'Twitter', icon: '🐦', href: '#', color: '#1da1f2' },
  { name: 'Discord', icon: '💬', href: '#', color: '#5865f2' },
  { name: 'Email', icon: '📧', href: '#', color: '#ea4335' },
];

export default function AdvancedFooter() {
  return (
    <footer className="advanced-footer">
      <div className="footer-liquid-bg">
        <svg className="footer-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,0 C200,80 400,80 600,40 C800,0 1000,60 1200,40 L1200,0 L0,0 Z"
            fill="url(#footer-gradient)"
            animate={{
              d: [
                'M0,0 C200,80 400,80 600,40 C800,0 1000,60 1200,40 L1200,0 L0,0 Z',
                'M0,0 C200,40 400,100 600,80 C800,60 1000,30 1200,50 L1200,0 L0,0 Z',
                'M0,0 C200,80 400,80 600,40 C800,0 1000,60 1200,40 L1200,0 L0,0 Z',
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="footer-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#667eea" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#764ba2" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#f093fb" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="footer-content-advanced">
        <motion.div
          className="footer-brand-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="footer-brand">Bugs and Errors Studio</h2>
          <p className="footer-tagline">Innovating the Future with Cutting-Edge Technology</p>

          <div className="footer-newsletter">
            <h3>Stay Updated</h3>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="footer-links-grid">
          <motion.div
            className="footer-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3>Our Divisions</h3>
            <ul>
              {footerLinks.divisions.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href}>{link.name}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="footer-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Company</h3>
            <ul>
              {footerLinks.company.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href}>{link.name}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="footer-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3>Resources</h3>
            <ul>
              {footerLinks.resources.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href}>{link.name}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="footer-social-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3>Connect With Us</h3>
          <div className="social-links-advanced">
            {socialLinks.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.href}
                className="social-link-advanced"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.5 + i * 0.05, type: 'spring' }}
                whileHover={{ scale: 1.15, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                style={{ '--social-color': social.color } as React.CSSProperties}
              >
                <span className="social-icon-advanced">{social.icon}</span>
                <span className="social-name">{social.name}</span>
                <span className="social-glow"></span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="footer-bottom-content">
            <p>&copy; 2024 Bugs and Errors Studio. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <span className="separator">•</span>
              <a href="#">Terms of Service</a>
              <span className="separator">•</span>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
          <p className="footer-built-with">
            Built with React, Three.js, GSAP & Creative Vision ✨
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
