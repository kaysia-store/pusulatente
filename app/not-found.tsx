import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5">
      <p className="text-xs tracking-[0.22em] text-brass uppercase">Pusula Tente</p>
      <h1 className="mt-3 font-serif text-5xl">Sayfa bulunamadı</h1>
      <p className="mt-4 text-ink-soft">Aradığınız adres yayında değil.</p>
      <Link href="/" className="btn mt-8 w-fit">
        Ana sayfa
      </Link>
    </div>
  );
}
