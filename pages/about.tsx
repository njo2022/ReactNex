
import Navbar from '../components/Navbar';
import styles from '../styles/About.module.css';

export default function About() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <main className={styles.mainContent}>
        <h1 className={styles.title}>
          Mon Parcours et Mes Compétences
          <span className={styles.underline}></span>
        </h1>
        <div className={styles.grid}>
          <section className={styles.profileSection}>
            <div className={styles.profileCircle}>
              <span className={styles.profileText}>Photo Profil</span>
            </div>
            <div className={styles.experience}>5 ans d'expérience Full-Stack</div>
          </section>
          <section className={styles.skillsSection}>
            <h2 className={styles.skillsTitle}>Compétences Techniques Clés</h2>
            <p className={styles.skillsDesc}>
              Mon expertise principale réside dans la construction d'applications modernes en utilisant l'écosystème Next.js et la conception d'architectures basées sur les microservices et le Cloud (Vercel/AWS).
            </p>
            <div className={styles.skillGroup}>
              <div className={styles.skillLabel}>Frontend</div>
              <div className={styles.tags}>
                <span className={styles.tag}>Next.js (App Router & Pages)</span>
                <span className={styles.tag}>React</span>
                <span className={styles.tag}>TypeScript</span>
                <span className={styles.tag}>Tailwind CSS</span>
                <span className={styles.tag}>Zustand/Redux</span>
              </div>
            </div>
            <div className={styles.skillGroup}>
              <div className={styles.skillLabel}>Backend & BDD</div>
              <div className={styles.tags}>
                <span className={styles.tag}>Node.js (Express)</span>
                <span className={styles.tag}>Prisma/TypeORM</span>
                <span className={styles.tag}>PostgreSQL</span>
                <span className={styles.tag}>MongoDB</span>
                <span className={styles.tag}>Auth0/NextAuth</span>
              </div>
            </div>
            <div className={styles.skillGroup}>
              <div className={styles.skillLabel}>DevOps & Cloud</div>
              <div className={styles.tags}>
                <span className={styles.tag}>Docker</span>
                <span className={styles.tag}>Kubernetes (Base)</span>
                <span className={styles.tag}>Vercel</span>
                <span className={styles.tag}>AWS S3/Lambda</span>
                <span className={styles.tag}>CI/CD (Github Actions)</span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}