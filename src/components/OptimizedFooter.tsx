import { motion } from 'framer-motion';
import { memo } from 'react';

const OptimizedFooter = memo(() => {
  const footerLinks = {
    services: [
      { name: 'Web Development', href: '#' },
      { name: 'Mobile Apps', href: '#' },
      { name: 'AI Solutions', href: '#' },
      { name: 'Cloud Services', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Support', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'GitHub', icon: '💻', color: '#333' },
    { name: 'LinkedIn', icon: '💼', color: '#0077b5' },
    { name: 'Twitter', icon: '🐦', color: '#1da1f2' },
    { name: 'Discord', icon: '💬', color: '#5865f2' },
  ];

  return (
    <footer className="optimized-footer">
      <div className="footer-container-opt">
        <motion.div
          className="footer-main-opt"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="footer-brand-opt">
            <h3>Bugs and Errors Studio</h3>
            <p>Innovating the Future with Cutting-Edge Technology</p>

            <div className="newsletter-opt">
              <h4>Stay Updated</h4>
              <div className="newsletter-form-opt">
                <input type="email" placeholder="Enter your email" />
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>

          <div className="footer-links-opt">
            <div className="footer-column-opt">
              <h4>Services</h4>
              <ul>
                {footerLinks.services.map((link, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a href={link.href}>{link.name}</a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="footer-column-opt">
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a href={link.href}>{link.name}</a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="footer-column-opt">
              <h4>Resources</h4>
              <ul>
                {footerLinks.resources.map((link, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a href={link.href}>{link.name}</a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-social-opt"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h4>Connect With Us</h4>
          <div className="social-links-opt">
            {socialLinks.map((social, i) => (
              <motion.a
                key={i}
                href="#"
                className="social-link-opt"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.05, type: 'spring' }}
                whileHover={{ scale: 1.1, y: -3 }}
                style={{ '--social-color': social.color } as React.CSSProperties}
              >
                <span className="social-icon-opt">{social.icon}</span>
                <span>{social.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom-opt"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p>&copy; 2024 Bugs and Errors Studio. All rights reserved.</p>
          <div className="footer-legal-opt">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
            <span>•</span>
            <a href="#">Cookie Policy</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
});

OptimizedFooter.displayName = 'OptimizedFooter';

export default OptimizedFooter;
