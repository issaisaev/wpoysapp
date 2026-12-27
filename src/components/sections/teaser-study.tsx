"use client";

import { sitePath } from "../../lib/site-path";

import { useEffect, useRef, useState } from "react";
import { dictionaries, type Locale } from "../../features/i18n/dictionaries";
import styles from "./teaser-study.module.css";

export function TeaserStudy({ locale }: { locale: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (!("IntersectionObserver" in window)) {
      setIsOpen(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsOpen(true);
        observer.disconnect();
      }
    }, { threshold: 0.35 });

    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return <main className={styles.canvas}>
    <div ref={sceneRef} className={`${styles.scene} ${isOpen ? styles.open : ""}`}>
      <div className={styles.innerPage} aria-hidden={!isOpen}>
        <p className={styles.teaserCopy}>{dictionaries[locale].teaser}</p>
      </div>
      <div className={styles.cover} aria-hidden={isOpen}>
        <span className={styles.logoCrop}>
          <img src={sitePath("/images/wpoys-02.png")} alt="" decoding="async" />
        </span>
      </div>
    </div>
  </main>;
}
