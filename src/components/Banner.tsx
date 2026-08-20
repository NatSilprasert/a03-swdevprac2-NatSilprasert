import Image from "next/image";
import styles from "./banner.module.css";

export default function Banner() {
  return (
    <section className={styles.banner}>
      <Image
        className={styles.image}
        src="/black.jpg"
        alt="Elegantly decorated event venue with table settings"
        fill
        priority
      />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.title}>where every event finds its venue</h1>
        <p className={styles.subtitle}>
          From weddings to corporate galas, we provide stunning catering
          venues and full-service event catering tailored to make your
          celebration unforgettable.
        </p>
      </div>
    </section>
  );
}
