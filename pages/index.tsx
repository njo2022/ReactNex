
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';
import Link from 'next/link';

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <main className={styles.mainContent}>
        <div className={styles.intro}>
          <span className={styles.topTitle}>Salut, je suis votre Partenaire</span>
          <h1 className={styles.name}>Patience,</h1>
          <h2 className={styles.role}>Développeur Full-Stack | Spécialiste Next.js &amp; TypeScript</h2>
          <p className={styles.desc}>Construire des applications web ultra-performantes et évolutives.</p>
          <Link href="/projects" className={styles.ctaBtn}>Voir Mes Projets</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}