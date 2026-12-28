"use client";

import { sitePath } from "../../lib/site-path";

import { useState } from "react";
import type { Locale } from "../../features/i18n/dictionaries";
import { productPageCopy } from "../../features/i18n/product-page";
import styles from "./product-page.module.css";

const media = [
  { src: "/images/training-socks-flat.jpg", type: "image" },
  { src: "/images/training-socks-ice.jpg", type: "image" },
  { src: "/images/training-socks-video-poster.jpg", type: "video" },
] as const;

export function ProductGallery({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0);
  const t = productPageCopy[locale];
  const labels = [t.mediaOne, t.mediaTwo, t.mediaThree];
  const alts = [t.photoFlat, t.photoIce, t.video];
  const current = media[selected];

  return <section className={styles.gallery} aria-label={locale === "ru" ? "Галерея товара" : "Product gallery"}>
    <div className={`${styles.stage} ${current.type === "video" ? styles.stageVideo : ""}`}>
      {current.type === "video"
        ? <video key="product-video" controls playsInline preload="none" poster={sitePath("/images/training-socks-video-poster.jpg")} aria-label={t.video}>
            <source src={sitePath("/images/training-socks-packaging.mp4")} type="video/mp4" />
          </video>
        : <img key={current.src} src={sitePath(current.src)} alt={alts[selected]} width={selected === 0 ? 2560 : 1280} height={selected === 0 ? 1440 : 994} />}
    </div>
    <div className={styles.thumbs} aria-label={locale === "ru" ? "Выбрать фото или видео" : "Select photo or video"}>
      {media.map((item, index) => <button
        className={styles.thumb}
        type="button"
        key={item.src}
        aria-label={labels[index]}
        aria-pressed={selected === index}
        onClick={() => setSelected(index)}
      >
        <img src={sitePath(item.src)} alt="" loading="lazy" />
        {item.type === "video" && <span className={styles.play} aria-hidden="true">▶</span>}
        <span className={styles.thumbNumber} aria-hidden="true">0{index + 1}</span>
      </button>)}
    </div>
  </section>;
}
