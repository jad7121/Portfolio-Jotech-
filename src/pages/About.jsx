import { Code, Cpu, Globe } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        
        {/* The Intro Text */}
        <h1 className={styles.title}>About <span className={styles.highlight}>JOTECH</span></h1>
        <p className={styles.bio}>
          Welcome to the digital workspace of <strong>Joseph Acquah</strong>. 
          I am a developer who blends creative design with robust engineering. 
          My goal is simple: to build software that not only works perfectly but feels effortless to use.
        </p>

        {/* 3 Quick Cards */}
        <div className={styles.grid}>
          <div className={styles.card}>
            <Code className={styles.icon} size={40} />
            <h3>Clean Code</h3>
            <p>I write maintainable, efficient, and scalable code for the modern web.</p>
          </div>

          <div className={styles.card}>
            <Cpu className={styles.icon} size={40} />
            <h3>Modern Tech</h3>
            <p>Utilizing the latest frameworks and tools to build fast applications.</p>
          </div>

          <div className={styles.card}>
            <Globe className={styles.icon} size={40} />
            <h3>Global Standard</h3>
            <p>Building responsive solutions that look great on any device.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;