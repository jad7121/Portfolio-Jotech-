import { ExternalLink } from 'lucide-react';
import styles from './ProjectCard.module.css';

const ProjectCard = ({ project }) => {
  return (
    <div className={styles.card}>
      <img src={project.image} alt={project.title} className={styles.image} />
      <div className={styles.content}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        
        <div className={styles.tags}>
          {project.tech.map((t, index) => (
            <span key={index} className={styles.tag}>{t}</span>
          ))}
        </div>

        <a href={project.link} target="_blank" rel="noreferrer" className={styles.link}>
          View Website <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;