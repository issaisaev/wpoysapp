"use client";

import { useEffect } from "react";
import { sitePath } from "../lib/site-path";

export default function Home() {
  useEffect(() => {
    const saved = document.cookie.match(/(?:^|; )wpoys-locale=(ru|en)(?:;|$)/)?.[1];
    window.location.replace(sitePath(saved === "en" ? "/en/" : "/ru/"));
  }, []);

  return <main className="locale-entry"><p>WPOYS</p><nav aria-label="Language"><a href={sitePath("/ru/")}>RU</a><a href={sitePath("/en/")}>EN</a></nav></main>;
}
