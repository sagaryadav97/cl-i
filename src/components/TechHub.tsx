import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Web Development',
    description: 'Building scalable, high-performance web applications using modern frameworks and technologies.',
    icon: '🌐',
  },
  {
    title: 'Mobile Solutions',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    icon: '📱',
  },
  {
    title: 'Cloud Services',
    description: 'Architecting and deploying robust cloud infrastructure for seamless scalability.',
    icon: '☁️',
  },
  {
    title: 'DevOps & CI/CD',
    description: 'Streamlining development workflows with automated testing and deployment pipelines.',
    icon: '⚙️',
  },
];

export default function TechHub() {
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
        x: -100,
        opacity: 0,
      });

      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="tech-hub section">
      <div className="section-content">
        <h2 ref={titleRef} className="section-title">
          Tech Hub
        </h2>
        <p className="section-description">
          Comprehensive technology services to bring your vision to life
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="card-glow"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
