import { siteConfig } from "@/data/siteConfig";

export default function TrustPoints() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 max-w-xl">
        <p className="font-hand text-2xl text-wood-dark">why parents choose us</p>
        <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
          Built like it has to survive childhood
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.trustPoints.map((point) => (
          <div
            key={point.title}
            className="rounded-2xl border-2 border-dashed border-wood bg-white/50 p-5"
          >
            <h3 className="font-display text-lg font-700 text-ink">{point.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{point.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
