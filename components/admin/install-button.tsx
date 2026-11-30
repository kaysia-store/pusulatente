"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/admin/icon";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function alreadyInstalled() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    nav.standalone === true
  );
}

export function InstallButton({ compact = false }: { compact?: boolean }) {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
    if (alreadyInstalled()) return;

    const onPrompt = (event: Event) => {
      if (alreadyInstalled()) return;
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstalled = () => setPrompt(null);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!prompt) return null;

  return (
    <button
      type="button"
      onClick={async () => {
        await prompt.prompt();
        await prompt.userChoice;
        setPrompt(null);
      }}
      className={
        compact
          ? "inline-flex h-9 items-center gap-1 rounded-full border border-[#d6cec1] bg-[#faf7f2] px-3 text-[13px]"
          : "inline-flex min-h-10 items-center gap-2 text-sm"
      }
    >
      <Icon name="download" className={compact ? "text-[16px]" : "text-[18px]"} />
      İndir
    </button>
  );
}
