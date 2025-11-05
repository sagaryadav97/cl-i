import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const aiServices = [
  {
    title: 'AI Workflow Automation',
    description: 'Streamline your business processes with intelligent automation solutions powered by cutting-edge AI.',
    features: ['Process Mining', 'Intelligent Routing', 'Auto-Documentation'],
  },
  {
    title: 'Machine Learning Solutions',
    description: 'Custom ML models tailored to your specific business needs and data.',
    features: ['Predictive Analytics', 'Computer Vision', 'NLP Processing'],
  },
  {
    title: 'AI Integration',
    description: 'Seamlessly integrate AI capabilities into your existing systems and workflows.',
    features: ['API Development', 'Model Deployment', 'Performance Monitoring'],
  },
];

export default function AIGency() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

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
        scale: 0.8,
        opacity: 0,
      });

      gsap.from('.ai-service-item', {
        scrollTrigger: {
          trigger: '.ai-services-container',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        x: (index) => (index % 2 === 0 ? -100 : 100),
        opacity: 0,
        stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="ai-gency section">
      <div className="section-content">
        <h2 ref={titleRef} className="section-title gradient-text">
          AI Gency
        </h2>
        <p className="section-description">
          AI-powered automation solutions that transform how you work
        </p>

        <div className="ai-services-container">
          {aiServices.map((service, index) => (
            <motion.div
              key={index}
              className="ai-service-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <div className="ai-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="features-list">
                  {service.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.2 + idx * 0.1 + 0.3 }}
                    >
                      <span className="feature-bullet">→</span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="ai-service-visual">
                <div className="floating-orb"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
