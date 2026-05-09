import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import styles from './Projects.module.css';

const Projects = () => {
  return (
    <div className={styles.pageContainer}>
      <h2 className={styles.heading}>My Work</h2>
      <div className={styles.grid}>
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;