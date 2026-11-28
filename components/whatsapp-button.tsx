export function WhatsAppButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 bg-ink px-4 py-3 text-sm text-sand shadow-lg"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" aria-hidden="true" />
      WhatsApp
    </a>
  );
}
