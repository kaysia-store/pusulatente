"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

function shortestTurn(from: number, to: number) {
  return from + ((((to - from + 540) % 360) + 360) % 360) - 180;
}

export function ScrollTopButton() {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const read = () => {
      const root = document.scrollingElement ?? document.documentElement;
      const y = window.scrollY || root.scrollTop || 0;
      const max = root.scrollHeight - root.clientHeight;
      const atEnd = pathname === "/" && max > 0 && y >= max - 72;
      setVisible(y > 480);

      const mark = buttonRef.current;
      const target = document.getElementById("kaysia");
      if (!atEnd || !mark || !target) {
        setAngle((current) => {
          const next = shortestTurn(current, 0);
          return Math.abs(next) < 0.5 ? 0 : next;
        });
        return;
      }

      const from = mark.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const aim = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      setAngle((current) => {
        const next = shortestTurn(current, aim);
        return Math.abs(next - current) < 0.5 ? current : next;
      });
    };

    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [pathname, visible]);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label="Sayfanın başına dön"
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={`fixed right-4 bottom-[5.25rem] z-30 inline-flex h-14 w-14 items-center justify-center ${visible ? "" : "pointer-events-none opacity-0"}`}
    >
      <img
        src="/images/yukari.png"
        alt=""
        style={{ transform: `rotate(${angle}deg)` }}
        className="h-14 w-14 object-contain drop-shadow-lg transition-transform duration-700 ease-in-out motion-reduce:transition-none"
      />
    </button>
  );
}
