import "./globals.css";
import type { ReactNode } from "react";
import type { Viewport } from "next";
import { MiniAppBridge } from "../components/telegram/mini-app-bridge";
import { LocaleDocument } from "../components/interaction/locale-document";

export const metadata = {
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#000000",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ru">
    <head>
      <script id="wpoys-first-visit" dangerouslySetInnerHTML={{ __html: `
        try {
          var route = window.location.pathname;
          var basePath = ${JSON.stringify(process.env.NEXT_PUBLIC_BASE_PATH ?? "")};
          if (basePath && route.startsWith(basePath + "/")) route = route.slice(basePath.length);
          var storage = window.sessionStorage;
          if (route !== "/" && storage.getItem("wpoys-intro-seen") !== "1") {
            storage.setItem("wpoys-intro-seen", "1");
            if (/^\\/(?:ru|en)\\/?$/.test(route)) {
              document.documentElement.classList.add("intro-first-visit");
              var finishIntro = function () {
                window.setTimeout(function () {
                  document.documentElement.classList.remove("intro-first-visit");
                }, 5400);
              };
              if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", finishIntro, { once: true });
              } else {
                finishIntro();
              }
            }
          }
        } catch (_) {}
      ` }} />
    </head>
    <body>
      <LocaleDocument />
      <MiniAppBridge />
      <div className="site-intro" aria-hidden="true" />
      {children}
    </body>
  </html>;
}
