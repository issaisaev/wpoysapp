import { sitePath } from "../../lib/site-path";
import { dictionaries, type Locale } from "../../features/i18n/dictionaries";

export function MotionBands({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const items = ["WPOYS", t.shop, "TRAINING SOCKS", t.strength];
  return <section className="motion-bands" aria-label={locale === "ru" ? "Движущаяся строка бренда" : "Moving brand line"}>
    <div className="motion-band motion-band-forward" aria-hidden="true">
      <div className="motion-band-track">
        {[0, 1, 2].map((copy) => <div className="motion-band-group" key={copy}>
          {items.map((item, index) => <div className="motion-band-item" key={`${copy}-${item}-${index}`}>
            {item}<span className="motion-band-mark"><img src={sitePath("/images/wpoys-mountain-black.png")} alt="" decoding="async" /></span>
          </div>)}
        </div>)}
      </div>
    </div>
  </section>;
}
