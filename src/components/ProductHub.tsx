import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: 'AI Assistant Platform',
    category: 'Artificial Intelligence',
    description: 'A comprehensive AI assistant platform that integrates with your existing tools and workflows to boost productivity.',
    tech: ['GPT-4', 'LangChain', 'Vector DB', 'React'],
    status: 'Live',
  },
  {
    name: 'IoT Management Suite',
    category: 'Internet of Things',
    description: 'Monitor, control, and analyze IoT devices at scale with real-time analytics and predictive maintenance.',
    tech: ['MQTT', 'InfluxDB', 'Grafana', 'Node.js'],
    status: 'Beta',
  },
  {
    name: 'Smart Analytics Engine',
    category: 'Data Science',
    description: 'Transform raw data into actionable insights using advanced machine learning and visualization.',
    tech: ['Python', 'TensorFlow', 'Apache Spark', 'D3.js'],
    status: 'Live',
  },
  {
    name: 'Edge Computing Framework',
    category: 'Infrastructure',
    description: 'Deploy and manage edge computing workloads with automatic scaling and fault tolerance.',
    tech: ['Kubernetes', 'Edge Runtime', 'gRPC', 'Rust'],
    status: 'Development',
  },
];

export default function ProductHub() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        y: 100,
        opacity: 0,
      });

      gsap.from('.product-item', {
        scrollTrigger: {
          trigger: '.products-container',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        x: -100,
        opacity: 0,
        stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="product-hub section">
      <div className="section-content">
        <h2 ref={titleRef} className="section-title gradient-text">
          Product Hub
        </h2>
        <p className="section-description">
          Cutting-edge products built with advanced AI, IoT, and emerging technologies
        </p>

        <div className="products-container">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="product-item"
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="product-header">
                <div className="product-category">{product.category}</div>
                <div className={`product-status status-${product.status.toLowerCase()}`}>
                  {product.status}
                </div>
              </div>

              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <div className="tech-stack">
                {product.tech.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    className="tech-badge"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ delay: index * 0.15 + idx * 0.05 + 0.3 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              <motion.button
                className="product-button"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(102, 126, 234, 0.2)' }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Product →
              </motion.button>

              <div className="product-glow"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="innovation-banner"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <h3>Building Tomorrow's Technology Today</h3>
          <p>
            Our product development process combines agile methodologies with cutting-edge tech stacks,
            ensuring rapid iteration and market-leading solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
