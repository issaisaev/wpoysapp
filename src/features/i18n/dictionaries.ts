export const dictionaries = {
  ru: {
    home: "Главная", shop: "Магазин", story: "История", details: "О товаре",
    strength: "Сила", character: "Характер", discipline: "Дисциплина",
    slogan: "WHEN PAIN OPENS YOUR STRENGTH", heroLabel: "WPOYS 2.0 · концепция",
    heroAction: "Смотреть товар", mediaPending: "Место для согласованного оригинального кадра",
    productEyebrow: "Подтверждённая продукция", productAction: "Подробнее о товаре", buyAction: "Открыть товар",
    composition: "Состав", set: "В комплекте", pairs: "4 пары",
    cotton: "Хлопок", polyamide: "Полиамид", lycra: "Лайкра",
    card: "Коллекционная карточка BS74", sticker: "Фирменный стикер",
    noOrder: "Заказ в этой версии не оформляется.", kindness: "БУДЬТЕ ДОБРЕЕ.",
    socialLinks: "Социальные сети WPOYS",
    menu: "Меню", close: "Закрыть меню", language: "Язык", philosophy: "Философия", backHome: "На главную",
    teaserLabel: "Скоро", teaser: "Скоро тут проявится то, чем захочется проникнуться",
    title: "WPOYS 2.0 — TRAINING SOCKS",
    description: "Концепция WPOYS 2.0. TRAINING SOCKS и сведения о комплекте.",
  },
  en: {
    home: "Home", shop: "Shop", story: "Story", details: "Product details",
    strength: "Strength", character: "Character", discipline: "Discipline",
    slogan: "WHEN PAIN OPENS YOUR STRENGTH", heroLabel: "WPOYS 2.0 · concept",
    heroAction: "View product", mediaPending: "Space for an approved original image",
    productEyebrow: "Confirmed product", productAction: "Explore product details", buyAction: "Open product",
    composition: "Composition", set: "Included", pairs: "4 pairs",
    cotton: "Cotton", polyamide: "Polyamide", lycra: "Lycra",
    card: "BS74 collectible card", sticker: "Brand sticker",
    noOrder: "Orders are unavailable in this version.", kindness: "BE KIND.",
    socialLinks: "WPOYS social media",
    menu: "Menu", close: "Close menu", language: "Language", philosophy: "Philosophy", backHome: "Back to home",
    teaserLabel: "Coming soon", teaser: "Something worth opening is coming soon.",
    title: "WPOYS 2.0 — TRAINING SOCKS",
    description: "WPOYS 2.0 concept. TRAINING SOCKS and set details.",
  },
} as const;

export type Locale = keyof typeof dictionaries;
export function isLocale(value: string): value is Locale { return value === "ru" || value === "en"; }
