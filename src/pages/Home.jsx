import { portfolioData } from '../data/portfolioData';
import { Download } from 'lucide-react';
// 👇 1. Import the typewriter hook
import { Typewriter } from 'react-simple-typewriter'; 
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        {/* 👇 2. Update the H1 to use the Typewriter */}
        <h1>
          Hi, I'm{' '}
          <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
            {/* This component handles the typing effect */}
            <Typewriter
              words={[portfolioData.name, 'a Developer', 'a Tech Enthusiast']}
              loop={0}  // 0 means "infinite loop"
              cursor
              cursorStyle='|'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}// pause for 1s before deleting
            />
          </span>
        </h1>

        <h2 className={styles.role}>{portfolioData.role}</h2>
        <p className={styles.bio}>{portfolioData.bio}</p>
        
        <div className={styles.buttonContainer}>
          <a 
            href={portfolioData.resumeUrl} 
            download="Resume.pdf"
            className={styles.cvButton}
          >
            Download CV <Download size={18} />
          </a>
        </div>

        <div className={styles.skillsContainer}>
            {portfolioData.skills?.map((skill) => (
                <span key={skill} className={styles.skillBadge}>
                    {skill}
                </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Home;