"use client";

import { sitePath } from "../../lib/site-path";

import Link from "next/link";
import { useRef, useState } from "react";
import { trainingSocks } from "../../content/product";
import { dictionaries, type Locale } from "../../features/i18n/dictionaries";
import { orderCopy } from "../../features/i18n/order";
import styles from "./order-card.module.css";

type FieldKey = "name" | "phone" | "email" | "telegram" | "city" | "address";
type FieldValues = Record<FieldKey, string>;

const emptyValues: FieldValues = {
  name: "", phone: "", email: "", telegram: "", city: "", address: "",
};

export function OrderCard({ locale }: { locale: Locale }) {
  const t = orderCopy[locale];
  const common = dictionaries[locale];
  const other: Locale = locale === "ru" ? "en" : "ru";
  const [quantity, setQuantity] = useState(1);
  const [values, setValues] = useState<FieldValues>(emptyValues);
  const [review, setReview] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const contactFields = [
    { key: "name", label: t.name, required: true, type: "text", autocomplete: "name" },
    { key: "phone", label: t.phone, required: true, type: "tel", autocomplete: "tel" },
    { key: "email", label: t.email, required: false, type: "email", autocomplete: "email" },
    { key: "telegram", label: t.telegram, required: false, type: "text", autocomplete: "off" },
  ] as const;
  const deliveryFields = [
    { key: "city", label: t.city, required: true, type: "text", autocomplete: "address-level2" },
    { key: "address", label: t.address, required: true, type: "text", autocomplete: "street-address" },
  ] as const;

  function renderField(field: typeof contactFields[number] | typeof deliveryFields[number]) {
    return <div className={styles.field} key={field.key}>
      <label htmlFor={`order-${field.key}`}>{field.label}</label>
      <input
        id={`order-${field.key}`}
        name={field.key}
        type={field.type}
        autoComplete={field.autocomplete}
        required={field.required}
        value={values[field.key]}
        onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
      />
    </div>;
  }

  function handlePreview() {
    const invalid = formRef.current?.querySelector<HTMLInputElement>("input:invalid");
    if (invalid) {
      const optional = invalid.closest("details");
      if (optional) optional.open = true;
      invalid.reportValidity();
      return;
    }
    setReview(true);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return <main className={styles.page} id="main" data-order>
    <div className={styles.card}>
      <div className={styles.topline}>
        <div className={styles.brandLine}><span className={styles.brandMark}><img src={sitePath("/images/wpoys-02.png")} alt="WPOYS" /></span><span>/ 01</span></div>
        <div className={styles.topActions}>
          <Link href={`/${other}/order`} aria-label={`${common.language}: ${other.toUpperCase()}`}>{other.toUpperCase()}</Link>
          <Link className={styles.close} href={`/${locale}#shop`} aria-label={t.close} title={t.close}>×</Link>
        </div>
      </div>

      <h1 className={styles.title}>{review ? t.reviewTitle : t.title}</h1>
      <p className={styles.subtitle}>{review ? t.reviewSubtitle : t.subtitle}</p>

      <div className={styles.product} aria-label={t.product}>
        <img src={sitePath("/images/training-socks-ice.jpg")} alt={locale === "ru" ? "Носки TRAINING SOCKS" : "TRAINING SOCKS"} />
        <div className={styles.productCopy}>
          <strong>{trainingSocks.name}</strong>
          <span>{common.pairs}</span>
        </div>
        <div className={styles.quantity} aria-label={t.quantity}>
          <button type="button" aria-label={t.decrease} disabled={quantity <= 1} onClick={() => setQuantity((number) => Math.max(1, number - 1))}>−</button>
          <output aria-label={t.quantity}>{quantity}</output>
          <button type="button" aria-label={t.increase} disabled={quantity >= 99} onClick={() => setQuantity((number) => Math.min(99, number + 1))}>+</button>
        </div>
      </div>

      {review ? <section className={styles.review} aria-label={t.reviewTitle}>
        <div className={styles.reviewGroup}>
          <h2>{t.contact}</h2>
          {contactFields.filter((field) => field.required || values[field.key]).map((field) => <p key={field.key}><span>{field.label}</span><strong>{values[field.key]}</strong></p>)}
        </div>
        <div className={styles.reviewGroup}>
          <h2>{t.delivery}</h2>
          {deliveryFields.map((field) => <p key={field.key}><span>{field.label}</span><strong>{values[field.key]}</strong></p>)}
        </div>
        <p className={styles.note}>{t.reviewNote}</p>
        <button className={styles.primary} type="button" onClick={() => setReview(false)}>{t.edit}<span aria-hidden="true">↗</span></button>
      </section> : <div className={styles.form} role="form" aria-label={t.subtitle} ref={formRef}>
        <section className={styles.formGroup} aria-labelledby="order-contact">
          <h2 id="order-contact"><span>01</span>{t.contact}</h2>
          <div className={styles.fields}>{contactFields.slice(0, 2).map(renderField)}</div>
          <details className={styles.optional}>
            <summary>{t.optionalContact}<span aria-hidden="true">+</span></summary>
            <div className={styles.fields}>{contactFields.slice(2).map(renderField)}</div>
          </details>
        </section>
        <section className={styles.formGroup} aria-labelledby="order-delivery">
          <h2 id="order-delivery"><span>02</span>{t.delivery}</h2>
          <div className={styles.fields}>{deliveryFields.map(renderField)}</div>
          <p className={styles.hint}>{t.addressHint}</p>
        </section>
        <p className={styles.note}>{t.formNote}</p>
        <button className={styles.primary} type="button" onClick={handlePreview}>{t.preview}<span aria-hidden="true">↗</span></button>
      </div>}
    </div>
  </main>;
}
