"use client";

import Script from "next/script";

type TelegramWebApp = {
  initData: string;
  ready: () => void;
  expand: () => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
};

export function MiniAppBridge() {
  function prepareTelegram() {
    const telegram = (window as typeof window & { Telegram?: { WebApp?: TelegramWebApp } }).Telegram?.WebApp;
    if (!telegram?.initData) return;

    telegram.setHeaderColor("#000000");
    telegram.setBackgroundColor("#000000");
    telegram.ready();
    telegram.expand();
  }

  return <Script src="https://telegram.org/js/telegram-web-app.js" strategy="afterInteractive" onReady={prepareTelegram} />;
}
