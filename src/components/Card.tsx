import Image from "next/image";
import styles from "./card.module.css";

export default function Card() {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          className={styles.image}
          src="/black.jpg"
          alt="Banquet hall set up for a catered event"
          fill
        />
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>Grand Banquet Hall</h2>
        <p className={styles.description}>
          Host up to 300 guests in our elegant banquet hall, complete with
          customizable catering menus, professional staff, and flexible
          floor plans for weddings, conferences, and private parties.
        </p>
      </div>
    </div>
  );
}
