"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const nodes = new Set<HTMLSpanElement>();

let frame = 0;
let lastTime = 0;
let heading = 0;
let target = 0;
let recentSpeed = 0;
let lastScroll = 0;
let sawScroll = false;
let sway: { start: number; amp: number } | null = null;
let bootTimer = 0;
let reduce = false;
let listening = false;
let reduceQuery: MediaQueryList | null = null;

function readTarget() {
  const root = document.scrollingElement ?? document.documentElement;
  const max = root.scrollHeight - root.clientHeight;
  const y = window.scrollY || root.scrollTop || 0;
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, y / max)) * 360;
}

function ease(u: number) {
  const t = Math.min(1, Math.max(0, u));
  return 1 - (1 - t) ** 3;
}

function swayOffset(now: number) {
  if (!sway) return 0;
  const elapsed = (now - sway.start) / 1000;
  const amp = sway.amp;
  const back = -Math.min(6, amp * 0.62);
  if (elapsed < 0.26) return amp * ease(elapsed / 0.26);
  if (elapsed < 0.68) return amp + (back - amp) * ease((elapsed - 0.26) / 0.42);
  if (elapsed < 1.12) return back * (1 - ease((elapsed - 0.68) / 0.44));
  sway = null;
  return 0;
}

function paint(now: number) {
  const value = `rotate(${(heading + swayOffset(now)).toFixed(2)}deg)`;
  nodes.forEach((node) => {
    node.style.transform = value;
  });
}

function playSway(amp: number) {
  if (reduce || sway || nodes.size === 0) return;
  sway = { start: performance.now(), amp: Math.min(11, Math.max(5.5, amp)) };
  start();
}

function loop(now: number) {
  const dt = Math.min(0.034, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  const next = readTarget();
  const speed = Math.abs(next - target) / dt;
  target = next;
  recentSpeed = Math.max(speed, recentSpeed * Math.exp(-dt / 0.28));
  heading += (target - heading) * (1 - Math.exp(-dt / 0.07));

  const scrolling = now - lastScroll < 160;
  if (sawScroll && !scrolling && !sway) {
    sawScroll = false;
    sway = {
      start: now,
      amp: Math.min(11, Math.max(5.5, 6 + Math.min(5, recentSpeed * 0.018))),
    };
  }

  paint(now);

  const moving = Boolean(sway) || Math.abs(target - heading) > 0.15 || now - lastScroll < 180;
  frame = moving ? window.requestAnimationFrame(loop) : 0;
}

function start() {
  if (frame || reduce) return;
  lastTime = performance.now();
  frame = window.requestAnimationFrame(loop);
}

function onScroll() {
  if (reduce) return;
  window.clearTimeout(bootTimer);
  lastScroll = performance.now();
  sawScroll = true;
  start();
}

function onResize() {
  if (reduce) return;
  start();
}

function onReduceChange() {
  reduce = Boolean(reduceQuery?.matches);
  if (!reduce) return;
  window.clearTimeout(bootTimer);
  sway = null;
  sawScroll = false;
  if (frame) window.cancelAnimationFrame(frame);
  frame = 0;
  nodes.forEach((node) => {
    node.style.transform = "";
  });
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", onResize);
  window.visualViewport?.addEventListener("resize", onResize);
  reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  reduceQuery.addEventListener("change", onReduceChange);
}

function silence() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", onScroll);
  document.removeEventListener("scroll", onScroll, true);
  window.removeEventListener("resize", onResize);
  window.removeEventListener("orientationchange", onResize);
  window.visualViewport?.removeEventListener("resize", onResize);
  reduceQuery?.removeEventListener("change", onReduceChange);
  reduceQuery = null;
  window.clearTimeout(bootTimer);
  if (frame) window.cancelAnimationFrame(frame);
  frame = 0;
  sway = null;
  sawScroll = false;
}

function bind(node: HTMLSpanElement) {
  const first = nodes.size === 0;
  nodes.add(node);
  node.dataset.live = "1";
  if (first) {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target = readTarget();
    heading = target;
    recentSpeed = 0;
    if (!reduce) {
      listen();
      bootTimer = window.setTimeout(() => {
        if (!sawScroll) playSway(6.5);
      }, 280);
    }
  } else if (!reduce) {
    paint(performance.now());
  }

  return () => {
    nodes.delete(node);
    node.style.transform = "";
    if (nodes.size === 0) silence();
  };
}

export function LiveCompass({
  active = true,
  className = "",
  children,
}: {
  active?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const node = ref.current;
    if (!node || !active) return;
    return bind(node);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    start();
  }, [pathname, active]);

  return (
    <span ref={ref} className={className ? `compass-live inline-flex shrink-0 ${className}` : "compass-live inline-flex shrink-0"}>
      {children}
    </span>
  );
}
