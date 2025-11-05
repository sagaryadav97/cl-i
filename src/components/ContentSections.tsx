import { motion } from 'framer-motion';
import { memo } from 'react';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

// Tech Hub Section
export const TechHubContent = memo(() => {
  const services = [
    {
      icon: '🚀',
      title: 'Web Development',
      description: 'Modern, responsive web applications built with React, Next.js, and cutting-edge frameworks.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Node.js'],
      projects: '150+',
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
      technologies: ['React Native', 'Flutter', 'iOS', 'Android'],
      projects: '80+',
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud architecture and infrastructure for modern applications.',
      technologies: ['AWS', 'Azure', 'GCP', 'Kubernetes'],
      projects: '120+',
    },
    {
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets.',
      technologies: ['Penetration Testing', 'Security Audits', 'Compliance'],
      projects: '60+',
    },
  ];

  return (
    <section className="content-section tech-hub-section">
      <div className="section-container">
        <motion.div
          className="section-header-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Our Services</span>
          <h2 className="section-title-content">Tech Hub</h2>
          <p className="section-subtitle-content">
            Comprehensive technology solutions powered by expert teams and proven methodologies
          </p>
        </motion.div>

        <div className="services-grid-content">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="service-card-optimized"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="card-glow-effect"></div>
              <div className="service-icon-optimized">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tech-tags">
                {service.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="service-footer-opt">
                <span className="projects-count">{service.projects} Projects</span>
                <button className="learn-more-btn">Learn More →</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

TechHubContent.displayName = 'TechHubContent';

// AI Gency Section
export const AIGencyContent = memo(() => {
  const aiServices = [
    {
      title: 'AI Workflow Automation',
      description: 'Transform repetitive tasks into intelligent, automated workflows that save time and reduce errors.',
      features: [
        { icon: '⚡', text: '10x Faster Processing', highlight: true },
        { icon: '🎯', text: 'Intelligent Routing' },
        { icon: '📊', text: 'Real-time Analytics' },
        { icon: '🔄', text: 'Auto Documentation' },
      ],
      caseStudy: 'Reduced processing time by 85% for Fortune 500 client',
    },
    {
      title: 'Custom AI Models',
      description: 'Bespoke machine learning models trained specifically for your business needs and data.',
      features: [
        { icon: '🧠', text: '95% Accuracy', highlight: true },
        { icon: '👁️', text: 'Computer Vision' },
        { icon: '💬', text: 'NLP Processing' },
        { icon: '🎨', text: 'Generative AI' },
      ],
      caseStudy: 'Achieved 95% accuracy for medical image classification',
    },
    {
      title: 'AI Integration Services',
      description: 'Seamlessly integrate AI capabilities into your existing systems and workflows.',
      features: [
        { icon: '🚀', text: '24/7 Uptime', highlight: true },
        { icon: '🔌', text: 'API Development' },
        { icon: '📈', text: 'Performance Monitoring' },
        { icon: '🛡️', text: 'Enterprise Security' },
      ],
      caseStudy: 'Integrated AI for 50+ enterprise clients successfully',
    },
  ];

  return (
    <section className="content-section ai-gency-section">
      <div className="section-container">
        <motion.div
          className="section-header-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">AI Solutions</span>
          <h2 className="section-title-content">AI Gency</h2>
          <p className="section-subtitle-content">
            Cutting-edge AI solutions that transform businesses and drive innovation
          </p>
        </motion.div>

        <div className="ai-services-grid">
          {aiServices.map((service, i) => (
            <motion.div
              key={i}
              className="ai-service-card-optimized"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
            >
              <div className="ai-card-header">
                <h3>{service.title}</h3>
                <div className="case-study-badge">
                  <span className="badge-icon">✓</span>
                  Case Study
                </div>
              </div>
              <p className="ai-description">{service.description}</p>

              <div className="ai-features-grid">
                {service.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className={`ai-feature-item ${feature.highlight ? 'highlight' : ''}`}
                  >
                    <span className="feature-icon-opt">{feature.icon}</span>
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>

              <div className="case-study-note">
                <span className="note-icon">📋</span>
                {service.caseStudy}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

AIGencyContent.displayName = 'AIGencyContent';

// Academy Section
export const AcademyContent = memo(() => {
  const courses = [
    {
      title: 'AI Tools Masterclass',
      level: 'Beginner → Expert',
      duration: '8 Weeks',
      students: '2,500+',
      rating: 4.9,
      modules: 32,
      description: 'Master ChatGPT, Midjourney, Stable Diffusion, and 20+ AI tools',
      highlights: ['Hands-on Projects', 'Industry Certificate', 'Lifetime Access'],
      price: '$299',
      color: '#667eea',
    },
    {
      title: 'Prompt Engineering Pro',
      level: 'Intermediate',
      duration: '4 Weeks',
      students: '1,800+',
      rating: 4.8,
      modules: 24,
      description: 'Advanced prompt engineering techniques for maximum AI output',
      highlights: ['Expert Strategies', 'Real Examples', '1-on-1 Mentoring'],
      price: '$199',
      color: '#f093fb',
    },
    {
      title: 'AI Automation Bootcamp',
      level: 'Advanced',
      duration: '6 Weeks',
      students: '1,200+',
      rating: 4.9,
      modules: 28,
      description: 'Build complete automation workflows using AI and no-code tools',
      highlights: ['10+ Projects', 'API Integration', 'Portfolio Ready'],
      price: '$399',
      color: '#4facfe',
    },
  ];

  return (
    <section className="content-section academy-section">
      <div className="section-container">
        <motion.div
          className="section-header-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Education</span>
          <h2 className="section-title-content">Academy</h2>
          <p className="section-subtitle-content">
            Master AI tools and technologies with expert-led courses and hands-on projects
          </p>
        </motion.div>

        <div className="courses-grid-opt">
          {courses.map((course, i) => (
            <motion.div
              key={i}
              className="course-card-optimized"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              style={{ '--course-color': course.color } as React.CSSProperties}
            >
              <div className="course-badge" style={{ background: course.color }}>
                {course.level}
              </div>

              <h3>{course.title}</h3>
              <p className="course-desc">{course.description}</p>

              <div className="course-meta">
                <div className="meta-item">
                  <span className="meta-icon">⏱️</span>
                  {course.duration}
                </div>
                <div className="meta-item">
                  <span className="meta-icon">👥</span>
                  {course.students}
                </div>
                <div className="meta-item">
                  <span className="meta-icon">⭐</span>
                  {course.rating}
                </div>
                <div className="meta-item">
                  <span className="meta-icon">📚</span>
                  {course.modules} Modules
                </div>
              </div>

              <div className="course-highlights">
                {course.highlights.map((highlight, idx) => (
                  <span key={idx} className="highlight-item">
                    ✓ {highlight}
                  </span>
                ))}
              </div>

              <div className="course-footer-opt">
                <div className="course-price">{course.price}</div>
                <motion.button
                  className="enroll-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Enroll Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academy Stats */}
        <motion.div
          className="academy-stats-opt"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {[
            { value: '5,000+', label: 'Students Trained', icon: '🎓' },
            { value: '100+', label: 'Courses Available', icon: '📚' },
            { value: '98%', label: 'Success Rate', icon: '🎯' },
            { value: '50+', label: 'Expert Instructors', icon: '👨‍🏫' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="academy-stat-item"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
            >
              <div className="stat-icon-opt">{stat.icon}</div>
              <div className="stat-value-opt">{stat.value}</div>
              <div className="stat-label-opt">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

AcademyContent.displayName = 'AcademyContent';

// Product Hub Section
export const ProductHubContent = memo(() => {
  const products = [
    {
      name: 'AI Command Center',
      category: 'Artificial Intelligence',
      status: 'Live',
      description: 'All-in-one AI platform integrating GPT-4, Claude, Gemini, and custom models for enterprise workflows.',
      features: [
        'Multi-Model Integration',
        'Custom Training',
        'API Management',
        'Analytics Dashboard',
      ],
      tech: ['GPT-4', 'LangChain', 'Vector DB', 'React', 'Python'],
      users: '50,000+',
      rating: 4.8,
      image: '🤖',
    },
    {
      name: 'IoT Control Hub',
      category: 'Internet of Things',
      status: 'Live',
      description: 'Enterprise-grade IoT platform with real-time monitoring, predictive maintenance, and edge computing.',
      features: [
        'Real-time Monitoring',
        'Predictive Analytics',
        'Edge Processing',
        'Device Management',
      ],
      tech: ['MQTT', 'InfluxDB', 'Grafana', 'Node.js', 'Docker'],
      users: '10,000+',
      rating: 4.7,
      image: '🌐',
    },
    {
      name: 'Analytics Engine Pro',
      category: 'Data Science',
      status: 'Live',
      description: 'Advanced analytics platform with ML-powered insights, automated reporting, and data visualization.',
      features: [
        'ML Predictions',
        'Auto Reports',
        'Data Visualization',
        'Custom Dashboards',
      ],
      tech: ['Python', 'TensorFlow', 'Apache Spark', 'D3.js', 'PostgreSQL'],
      users: '25,000+',
      rating: 4.9,
      image: '📊',
    },
  ];

  return (
    <section className="content-section product-hub-section">
      <div className="section-container">
        <motion.div
          className="section-header-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Our Products</span>
          <h2 className="section-title-content">Product Hub</h2>
          <p className="section-subtitle-content">
            Production-ready platforms built with cutting-edge technology and proven at scale
          </p>
        </motion.div>

        <div className="products-grid-opt">
          {products.map((product, i) => (
            <motion.div
              key={i}
              className="product-card-optimized"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="product-image-opt">{product.image}</div>

              <div className="product-header-opt">
                <div>
                  <span className="product-category-opt">{product.category}</span>
                  <h3>{product.name}</h3>
                </div>
                <span className={`product-status-opt status-${product.status.toLowerCase()}`}>
                  {product.status}
                </span>
              </div>

              <p className="product-description-opt">{product.description}</p>

              <div className="product-features-opt">
                {product.features.map((feature, idx) => (
                  <span key={idx} className="feature-badge-opt">
                    ✓ {feature}
                  </span>
                ))}
              </div>

              <div className="product-tech-opt">
                {product.tech.map((tech, idx) => (
                  <span key={idx} className="tech-chip-opt">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="product-footer-stats">
                <div className="stat-group">
                  <span className="stat-icon-prod">👥</span>
                  <span>{product.users} Users</span>
                </div>
                <div className="stat-group">
                  <span className="stat-icon-prod">⭐</span>
                  <span>{product.rating}/5.0</span>
                </div>
                <motion.button
                  className="explore-product-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

ProductHubContent.displayName = 'ProductHubContent';
