const steps = [
  {
    n: "01",
    title: "Tell us the room",
    body: "Share the space, the ages, and the theme in mind — over WhatsApp or a call.",
  },
  {
    n: "02",
    title: "Free site visit",
    body: "We measure the actual room so nothing is guessed from a floor plan.",
  },
  {
    n: "03",
    title: "Design & quote",
    body: "You get a design and a fixed price before anything is cut.",
  },
  {
    n: "04",
    title: "Built in our workshop",
    body: "Carpenters build your pieces to order, in imported materials, from scratch.",
  },
  {
    n: "05",
    title: "Delivered & installed",
    body: "We deliver and assemble on-site, covered by a 5-year warranty.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-wood-light/30 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 max-w-xl">
          <p className="font-hand text-2xl text-wood-dark">how a project actually happens</p>
          <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
            From your idea to a finished room
          </h2>
        </div>

        <ol className="grid gap-8 sm:grid-cols-5">
          {steps.map((s) => (
            <li key={s.n} className="relative">
              <span className="font-display text-4xl font-800 text-wood/50">{s.n}</span>
              <h3 className="mt-2 font-display text-base font-700 text-ink">{s.title}</h3>
              <p className="mt-1 text-sm text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
