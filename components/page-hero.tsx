export function PageHero({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text?: string;
}) {
  return (
    <header className="border-b border-line bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <p className="text-xs tracking-[0.22em] text-brass uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{text}</p>}
      </div>
    </header>
  );
}
