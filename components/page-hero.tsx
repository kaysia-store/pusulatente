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
    <header className="-mt-[8.75rem] border-b border-line bg-sand md:-mt-[9.25rem]">
      <div className="mx-auto max-w-6xl px-5 pt-40 pb-14 md:pt-44 md:pb-20">
        <p className="text-xs tracking-[0.22em] text-brass uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{text}</p>}
      </div>
    </header>
  );
}
