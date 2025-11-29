
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Contact.module.css';

export default function Contact() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <main className={styles.mainContent}>
        <h1 className={styles.title}>
          Me Contacter
          <span className={styles.underline}></span>
        </h1>
        <div className={styles.formCard}>
          <div className={styles.formIntro}>
            Intéressé par une collaboration ou un nouveau challenge ? Envoyez-moi un message !
          </div>
          <form className={styles.form}>
            <label htmlFor="name">Nom</label>
            <input type="text" id="name" name="name" className={styles.input} />
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" className={styles.input} />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} className={styles.textarea}></textarea>
            <button type="submit" className={styles.button}>Envoyer le Message</button>
          </form>
          <div className={styles.directContact}>
            Ou contactez-moi directement : <a href="mailto:alexandre.dubois@email.com">alexandre.dubois@email.com</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}