import { motion } from 'framer-motion';
import AdvancedSection from './AdvancedSection';
import LiquidCard from './LiquidCard';

const techServices = [
  {
    icon: '🌐',
    title: 'Web Development',
    description: 'Cutting-edge web applications with modern frameworks and architectures.',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: '📱',
    title: 'Mobile Solutions',
    description: 'Native and cross-platform apps delivering exceptional experiences.',
    tags: ['React Native', 'Flutter', 'iOS/Android'],
  },
  {
    icon: '☁️',
    title: 'Cloud Architecture',
    description: 'Scalable cloud infrastructure designed for performance and reliability.',
    tags: ['AWS', 'Azure', 'Kubernetes'],
  },
  {
    icon: '⚡',
    title: 'Performance Optimization',
    description: 'Lightning-fast applications optimized for speed and efficiency.',
    tags: ['WebGL', 'WebAssembly', 'CDN'],
  },
];

const aiServices = [
  {
    title: 'AI Workflow Automation',
    description: 'Intelligent automation that transforms business processes with machine learning.',
    features: ['Process Mining', 'Smart Routing', 'Auto Documentation', 'Predictive Analytics'],
    metric: { value: '10x', label: 'Faster Processing' },
  },
  {
    title: 'Machine Learning Solutions',
    description: 'Custom ML models trained on your data for specific business needs.',
    features: ['Computer Vision', 'NLP Processing', 'Recommendation Systems', 'Anomaly Detection'],
    metric: { value: '95%', label: 'Accuracy Rate' },
  },
  {
    title: 'AI Integration Services',
    description: 'Seamlessly integrate AI capabilities into existing systems and workflows.',
    features: ['API Development', 'Model Deployment', 'Real-time Inference', 'Monitoring'],
    metric: { value: '24/7', label: 'Uptime' },
  },
];

const courses = [
  {
    title: 'AI Tools Mastery',
    level: 'Beginner → Expert',
    duration: '8 weeks',
    modules: 24,
    color: '#667eea',
  },
  {
    title: 'Prompt Engineering Pro',
    level: 'Intermediate',
    duration: '4 weeks',
    modules: 16,
    color: '#f093fb',
  },
  {
    title: 'AI Automation Workflows',
    level: 'Advanced',
    duration: '6 weeks',
    modules: 20,
    color: '#4facfe',
  },
  {
    title: 'No-Code AI Builder',
    level: 'Beginner',
    duration: '5 weeks',
    modules: 18,
    color: '#43e97b',
  },
];

const products = [
  {
    name: 'AI Assistant Hub',
    category: 'Artificial Intelligence',
    status: 'Live',
    description: 'Comprehensive AI platform integrating GPT-4, Claude, and custom models.',
    tech: ['GPT-4', 'LangChain', 'Vector DB', 'React', 'FastAPI'],
    users: '50K+',
  },
  {
    name: 'IoT Command Center',
    category: 'Internet of Things',
    status: 'Beta',
    description: 'Real-time IoT device management with predictive maintenance.',
    tech: ['MQTT', 'InfluxDB', 'Grafana', 'Node.js', 'WebSocket'],
    users: '5K+',
  },
  {
    name: 'Smart Analytics Pro',
    category: 'Data Science',
    status: 'Live',
    description: 'Advanced analytics engine with ML-powered insights.',
    tech: ['Python', 'TensorFlow', 'Apache Spark', 'D3.js', 'Redis'],
    users: '100K+',
  },
];

export function TechHubSection() {
  return (
    <AdvancedSection id="1" title="Tech Hub" subtitle="Comprehensive Technology Services" theme="purple">
      <div className="services-grid-advanced">
        {techServices.map((service, i) => (
          <LiquidCard key={i} index={i} variant="glass">
            <div className="service-icon-large">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <div className="service-tags">
              {service.tags.map((tag, idx) => (
                <span key={idx} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </LiquidCard>
        ))}
      </div>
    </AdvancedSection>
  );
}

export function AIGencySection() {
  return (
    <AdvancedSection id="2" title="AI Gency" subtitle="AI-Powered Automation Solutions" theme="blue">
      <div className="ai-services-advanced">
        {aiServices.map((service, i) => (
          <LiquidCard key={i} index={i} variant="glow">
            <div className="ai-service-header">
              <h3>{service.title}</h3>
              <div className="metric-badge">
                <span className="metric-value">{service.metric.value}</span>
                <span className="metric-label">{service.metric.label}</span>
              </div>
            </div>
            <p>{service.description}</p>
            <ul className="features-list-advanced">
              {service.features.map((feature, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.1 + idx * 0.05 + 0.3 }}
                >
                  <span className="feature-icon">✓</span>
                  {feature}
                </motion.li>
              ))}
            </ul>
          </LiquidCard>
        ))}
      </div>
    </AdvancedSection>
  );
}

export function AcademySection() {
  return (
    <AdvancedSection id="3" title="Academy" subtitle="Master AI Tools & Technologies" theme="pink">
      <div className="courses-grid-advanced">
        {courses.map((course, i) => (
          <LiquidCard key={i} index={i}>
            <div
              className="course-header-advanced"
              style={{ '--course-color': course.color } as React.CSSProperties}
            >
              <div className="course-level">{course.level}</div>
              <div className="course-duration">{course.duration}</div>
            </div>
            <h3>{course.title}</h3>
            <div className="course-info">
              <div className="info-item">
                <span className="info-icon">📚</span>
                {course.modules} Modules
              </div>
              <div className="info-item">
                <span className="info-icon">🎓</span>
                Certificate
              </div>
            </div>
            <motion.button
              className="course-cta"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ background: course.color }}
            >
              Enroll Now
            </motion.button>
          </LiquidCard>
        ))}
      </div>

      <motion.div
        className="academy-stats-advanced"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {[
          { value: '5000+', label: 'Students Trained' },
          { value: '100+', label: 'Courses Available' },
          { value: '98%', label: 'Success Rate' },
          { value: '50+', label: 'Expert Instructors' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            className="stat-item-advanced"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.6 + i * 0.1, type: 'spring' }}
          >
            <h4>{stat.value}</h4>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </AdvancedSection>
  );
}

export function ProductHubSection() {
  return (
    <AdvancedSection id="4" title="Product Hub" subtitle="Cutting-Edge Products & Platforms" theme="cyan">
      <div className="products-grid-advanced">
        {products.map((product, i) => (
          <LiquidCard key={i} index={i} variant="glass">
            <div className="product-header-advanced">
              <span className="product-category">{product.category}</span>
              <span className={`product-status-advanced status-${product.status.toLowerCase()}`}>
                {product.status}
              </span>
            </div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="product-tech-stack">
              {product.tech.map((tech, idx) => (
                <span key={idx} className="tech-badge-advanced">
                  {tech}
                </span>
              ))}
            </div>
            <div className="product-footer">
              <div className="product-users">
                <span className="users-icon">👥</span>
                {product.users} Users
              </div>
              <motion.button
                className="product-cta-advanced"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore →
              </motion.button>
            </div>
          </LiquidCard>
        ))}
      </div>
    </AdvancedSection>
  );
}
