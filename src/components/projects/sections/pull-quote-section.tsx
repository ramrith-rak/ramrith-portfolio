export function PullQuoteSection({ text, attribution }: { text: string; attribution?: string }) {
  return (
    <section className="max-w-3xl mx-auto py-10 md:py-16 border-y border-border">
      <blockquote className="font-serif text-2xl md:text-4xl font-light italic leading-snug text-foreground/90 text-center">
        &ldquo;{text}&rdquo;
      </blockquote>
      {attribution && (
        <p className="font-mono text-xs text-muted text-center mt-5 tracking-[0.16em] uppercase">
          {attribution}
        </p>
      )}
    </section>
  );
}
