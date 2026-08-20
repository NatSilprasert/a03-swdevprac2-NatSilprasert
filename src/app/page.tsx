import styles from "./page.module.css";
import Banner from "@/components/Banner";
import Card from "@/components/Card";

export default function Home() {
  return (
    <div className={styles.page}>
      <Banner />
      <main className={styles.main}>
        <Card />
      </main>
    </div>
  );
}
