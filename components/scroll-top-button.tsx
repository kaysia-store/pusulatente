"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function ScrollTopButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [kaysia, setKaysia] = useState(false);

  useEffect(() => {
    const read = () => {
      const root = document.scrollingElement ?? document.documentElement;
      const y = window.scrollY || root.scrollTop || 0;
      const max = root.scrollHeight - root.clientHeight;
      setVisible(y > 480);
      setKaysia(pathname === "/" && max > 0 && y >= max - 72);
    };

    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Sayfanın başına dön"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="fixed right-4 bottom-[5.25rem] z-30 inline-flex h-14 w-14 items-center justify-center"
    >
      <img
        src="/images/yukari.png"
        alt=""
        className={`h-14 w-14 object-contain drop-shadow-lg transition-transform duration-700 ease-in-out motion-reduce:transition-none ${kaysia ? "rotate-180" : ""}`}
      />
    </button>
  );
}
