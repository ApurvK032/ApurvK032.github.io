import type { Metadata } from "next";
import Link from "next/link";

import styles from "./summer-rides.module.css";

export const metadata: Metadata = {
  title: "Apurv Kushwaha — Summer Rides",
  description:
    "An interactive view of Apurv Kushwaha's summer bike rides across the Twin Cities."
};

export default function SummerRidesPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.name}>
          Srinivas | Apurv | Ayaan
        </Link>
        <span className={styles.divider} aria-hidden="true" />
        <span className={styles.title}>Summer Rides · 2026</span>
        <Link href="/" className={styles.back}>
          Back to my website
        </Link>
      </header>
      <iframe
        className={styles.experience}
        src="https://summer-rides-2026.srinivas299792458.chatgpt.site/"
        title="Apurv's interactive summer bike ride summary"
        loading="eager"
        allow="fullscreen"
      />
    </main>
  );
}
