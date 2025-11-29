


import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Projects.module.css';
import Image from 'next/image';

const projects = [
  {
    title: 'SaaS Multi-Tenant',
    name: 'Projet 1',
    desc: 'Plateforme B2B construite avec Next.js, gRPC, et PostgreSQL. Rendement côté serveur optimisé.',
    tags: ['Next.js', 'SSR', 'PostgreSQL', 'Tailwind CSS'],
    image: '/SaaS Multi-Tenant.png',
  },
  {
    title: 'API de Microservices',
    name: 'Projet 2',
    desc: "Architecture RESTful et GraphQL utilisant Node.js et Express. Déployé sur Kubernetes.",
    tags: ['Node.js', 'GraphQL', 'Microservices', 'Kubernetes'],
    image: '/API de Microservices.png',
  },
  {
    title: 'Application Mobile Hybride',
    name: 'Projet 3',
    desc: "Application de suivi de fitness développée avec React Native et une API centralisée.",
    tags: ['React Native', 'TypeScript', 'Redux', 'Figma'],
    image: '/Application Mobile Hybride.png',
  },
];

export default function Projects() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <main className={styles.mainContent}>
        <h1 className={styles.title}>
          Mes Réalisations
          <span className={styles.underline}></span>
        </h1>
        <p className={styles.subtitle}>
          Une sélection de mes projets récents, mettant en lumière mon expertise en rendu côté serveur (SSR) et en performance Full-Stack.
        </p>
        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <div className={styles.card} key={idx}>
              <div className={styles.cardTitle}>{project.title}</div>
              {project.image ? (
                <div className={styles.cardImage} style={{padding:0,background:'none'}}>
                  <Image src={project.image} alt={project.name} width={180} height={110} style={{borderRadius:'8px'}} />
                </div>
              ) : (
                <div className={styles.cardImage}>{project.name}</div>
              )}
              <div className={styles.cardDesc}>{project.desc}</div>
              <div className={styles.tags}>
                {project.tags.map((tag, i) => (
                  <span className={styles.tag} key={i}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}