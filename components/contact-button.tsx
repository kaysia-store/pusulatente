"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { telHref, whatsappHref } from "@/lib/site";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.5.6 3.6.1.4 0 .7-.3 1L6.6 10.8Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.3-1.64-.59-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.4 1.02-.4.12 0 .23 0 .33.01.3.01.44.03.64.5.24.58.82 2 .89 2.15.07.14.12.32.02.51-.09.19-.14.31-.27.48-.14.16-.29.37-.41.49-.14.14-.28.29-.12.56.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.54.73 1.8.86.27.13.44.2.51.31.06.11.06.64-.18 1.32Z" />
    </svg>
  );
}

export function ContactButton({
  phone,
  whatsapp,
  topics,
}: {
  phone: string;
  whatsapp: string;
  topics: { path: string; title: string }[];
}) {
  const pathname = usePathname();
  const topic = topics.find((item) => item.path === pathname)?.title;
  const messageHref = whatsappHref(whatsapp || phone, topic);
  const callHref = telHref(phone || whatsapp);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  if (!messageHref && !callHref) return null;

  const callOffset = "bottom-[4.25rem]";
  const messageOffset = callHref ? "bottom-[8.5rem]" : "bottom-[4.25rem]";

  return (
    <div ref={rootRef} id={menuId} className="fixed bottom-4 left-4 z-30 h-14 w-14">
      {messageHref ? (
        <a
          id={`${menuId}-whatsapp`}
          href={messageHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={topic ? `WhatsApp ile ${topic} için yazın` : "WhatsApp ile Merhaba Pusula Tente yazın"}
          aria-hidden={open ? undefined : true}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className={`absolute left-0 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 ease-out motion-reduce:transition-none ${open ? `${messageOffset} opacity-100` : "pointer-events-none bottom-0 opacity-0"}`}
        >
          <WhatsAppIcon />
        </a>
      ) : null}
      {callHref ? (
        <a
          id={`${menuId}-call`}
          href={callHref}
          aria-label="Telefonla ara"
          aria-hidden={open ? undefined : true}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className={`absolute left-0 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#8a5a32] text-white shadow-lg transition-all duration-300 ease-out motion-reduce:transition-none ${open ? `${callOffset} opacity-100` : "pointer-events-none bottom-0 opacity-0"}`}
        >
          <PhoneIcon />
        </a>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "İletişimi kapat" : "Ara veya WhatsApp ile yaz"}
        onClick={() => setOpen((value) => !value)}
        className="absolute bottom-0 left-0 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#142033] text-white shadow-lg"
      >
        {open ? <CloseIcon /> : <PhoneIcon />}
      </button>
    </div>
  );
}
