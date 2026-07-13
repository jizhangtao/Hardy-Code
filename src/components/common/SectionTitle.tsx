interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({ eyebrow, title, intro, align = 'left' }: SectionTitleProps) {
  const isCenter = align === 'center';

  return (
    <div className={`reveal-up mb-10 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'}`}>
      {eyebrow && (
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-lime">{eyebrow}</p>
      )}
      <h2 className="font-display text-5xl uppercase leading-[0.88] text-white sm:text-7xl lg:text-8xl">
        {title}
      </h2>
      {intro && <p className="mt-6 text-base leading-8 text-mist-300 sm:text-lg">{intro}</p>}
    </div>
  );
}
