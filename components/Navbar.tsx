
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const router = useRouter();
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        Patience.dev
      </Link>
      <ul className={styles.navList}>
        <li>
          <Link href="/" className={`${styles.navLink} ${router.pathname === '/' ? styles.active : ''}`}>
            <span className={styles.navIcon}>👤</span> Accueil
          </Link>
        </li>
        <li>
          <Link href="/about" className={`${styles.navLink} ${router.pathname === '/about' ? styles.active : ''}`}>
            <span className={styles.navIcon}>💻</span> À Propos
          </Link>
        </li>
        <li>
          <Link href="/projects" className={`${styles.navLink} ${router.pathname === '/projects' ? styles.active : ''}`}>
            <span className={styles.navIcon}>📁</span> Projets
          </Link>
        </li>
        <li>
          <Link href="/contact" className={`${styles.navLink} ${router.pathname === '/contact' ? styles.active : ''}`}>
            <span className={styles.navIcon}>✉️</span> Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;