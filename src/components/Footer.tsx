import { motion } from 'framer-motion';

const divisions = [
  { name: 'Tech Hub', link: '#tech-hub' },
  { name: 'AI Gency', link: '#ai-gency' },
  { name: 'Academy', link: '#academy' },
  { name: 'Product Hub', link: '#product-hub' },
];

const socialLinks = [
  { name: 'GitHub', icon: '💻', link: '#' },
  { name: 'LinkedIn', icon: '💼', link: '#' },
  { name: 'Twitter', icon: '🐦', link: '#' },
  { name: 'Email', icon: '📧', link: '#' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <motion.div
          className="footer-main"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
        >
          <div className="footer-brand">
            <h2>Bugs and Errors Studio</h2>
            <p>Innovating the Future with Cutting-Edge Technology</p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h3>Our Divisions</h3>
              <ul>
                {divisions.map((division, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: false }}
                  >
                    <a href={division.link}>{division.name}</a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3>Connect With Us</h3>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    className="social-link"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: false }}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-name">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <h3>Get In Touch</h3>
              <p>Ready to start your next project?</p>
              <motion.button
                className="contact-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: false }}
        >
          <p>&copy; 2024 Bugs and Errors Studio. All rights reserved.</p>
          <p className="footer-tagline">Built with React, Three.js, and Creative Vision ✨</p>
        </motion.div>
      </div>

      <div className="footer-gradient"></div>
    </footer>
  );
}
