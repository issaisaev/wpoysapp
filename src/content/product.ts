export const trainingSocks = {
  id: "training-socks",
  name: "TRAINING SOCKS",
  pairs: 4,
  composition: [
    { fiber: "cotton", percent: 80 },
    { fiber: "polyamide", percent: 15 },
    { fiber: "lycra", percent: 5 },
  ],
  included: ["BS74", "sticker"],
  price: { amount: 900, currency: "RUB", source: "Owner confirmation, 2026-12-25" },
  orderUrl: "https://t.me/kazenoyam",
  source: "WPOYS specification V1.2, 2026-12-13",
} as const;
