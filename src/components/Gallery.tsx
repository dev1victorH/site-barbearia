export function Gallery() {
  return (
    <section id="galeria" className="bg-section py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-center font-display text-3xl sm:text-4xl">Galeria</h2>
        <p className="mt-3 text-center text-muted-foreground">Nossos trabalhos, em breve por aqui.</p>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex aspect-[4/5] items-center justify-center rounded-xl border border-border bg-section"
            >
              <span className="text-sm uppercase tracking-widest text-muted-foreground">Em breve</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
