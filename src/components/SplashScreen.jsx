import { useEffect, useState } from 'react';
import styles from './SplashScreen.module.css';

const SplashScreen = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // 1. Wait 2 seconds, then start the fade-out animation
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 2000);

    // 2. Wait for the fade-out to finish (0.5s), then tell App to switch views
    const cleanup = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(timer);
      clearTimeout(cleanup);
    };
  }, [onComplete]);

  return (
    <div className={`${styles.screen} ${fadeOut ? styles.hidden : ''}`}>
      <div className={styles.content}>
        {/* Uses your logo from the public folder */}
        <img src="public/Jotech-logo.jpg" alt="Jotech" className={styles.logo} />
        
        {/* A tech-style loading bar */}
        <div className={styles.loaderBox}>
            <div className={styles.loaderProgress}></div>
        </div>
        
        <p className={styles.loadingText}>LOADING SYSTEM...</p>
      </div>
    </div>
  );
};

export default SplashScreen;