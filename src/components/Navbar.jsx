import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react'; // 👈 Import Menu and X
import styles from './Navbar.module.css';

const Navbar = ({ theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle the menu
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Function to close menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={styles.navbar}>
      <Link to="/">
        <img src="public/Jotech-logo.jpg"  alt="Jotech Logo" className={styles.logoImage} />
      </Link>
      

      {/* 1. The Desktop Menu (Hidden on Mobile) */}
      <div className={`${styles.links} ${styles.desktopLinks}`}>
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <button onClick={toggleTheme} className={styles.themeBtn}>
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      {/* 2. The Hamburger Button (Visible ONLY on Mobile) */}
      <div className={styles.mobileControls}>
        <button onClick={toggleTheme} className={styles.themeBtn}>
           {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button onClick={toggleMenu} className={styles.hamburgerBtn}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* 3. The Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/projects" onClick={closeMenu}>Projects</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;