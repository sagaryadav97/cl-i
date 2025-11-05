import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    title: 'AI Tools Mastery',
    level: 'Beginner to Advanced',
    description: 'Master the latest AI tools including ChatGPT, Midjourney, Stable Diffusion, and more.',
    duration: '8 weeks',
    color: '#667eea',
  },
  {
    title: 'Prompt Engineering',
    level: 'Intermediate',
    description: 'Learn the art and science of crafting effective prompts for AI systems.',
    duration: '4 weeks',
    color: '#f093fb',
  },
  {
    title: 'AI Automation Workflows',
    level: 'Advanced',
    description: 'Build complex automation workflows using AI APIs and integration platforms.',
    duration: '6 weeks',
    color: '#4facfe',
  },
  {
    title: 'No-Code AI Solutions',
    level: 'Beginner',
    description: 'Create AI-powered applications without writing code using modern no-code platforms.',
    duration: '5 weeks',
    color: '#43e97b',
  },
];

export default function Academy() {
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
        rotateX: 90,
        opacity: 0,
      });

      gsap.from('.course-card', {
        scrollTrigger: {
          trigger: '.courses-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        scale: 0.8,
        opacity: 0,
        rotateY: 45,
        stagger: 0.15,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="academy section">
      <div className="section-content">
        <h2 ref={titleRef} className="section-title">
          Academy
        </h2>
        <p className="section-description">
          Empowering individuals and teams with AI knowledge and skills
        </p>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              className="course-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              style={{
                '--course-color': course.color,
              } as React.CSSProperties}
            >
              <div className="course-header">
                <div className="course-level">{course.level}</div>
                <div className="course-duration">{course.duration}</div>
              </div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <motion.button
                className="course-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
              <div className="course-glow" style={{ backgroundColor: course.color }}></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="academy-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="stat-item">
            <h4>1000+</h4>
            <p>Students Trained</p>
          </div>
          <div className="stat-item">
            <h4>50+</h4>
            <p>Courses Available</p>
          </div>
          <div className="stat-item">
            <h4>95%</h4>
            <p>Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
