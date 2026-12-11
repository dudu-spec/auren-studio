"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { WhatsApp } from "./Icons";

export function WhatsAppFloat() {
  const { dict } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink(dict.common.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.common.talkToUs}
      className={`group fixed bottom-5 right-5 z-40 inline-flex items-center transition-all duration-500 sm:bottom-7 sm:right-7 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-[0_12px_30px_-8px_rgba(200,169,106,0.65)] transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:3s]" />
        <WhatsApp className="relative h-6 w-6" />
      </span>
    </a>
  );
}
