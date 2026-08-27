import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: "Start a Project",
  description:
    "Get in touch with Kids Wood World to start a custom kids' furniture project — WhatsApp, email, or visit our Sharjah workshop.",
};

export default function ContactPage() {
  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.location.mapsQuery
  )}&output=embed`;

  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <p className="font-hand text-2xl text-wood-dark">let's build it</p>
      <h1 className="mt-1 font-display text-4xl font-800 text-ink sm:text-5xl">
        Start Your Child's Room
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink/70">
        Tell us the room and the ideas you have — the fastest way to reach
        our workshop is WhatsApp.
      </p>

      <div className="mt-8 grid gap-10 sm:grid-cols-2">
        <div className="space-y-6">
          <WhatsAppButton text={`Message ${siteConfig.contact.whatsappDisplay}`} />

          <div>
            <h2 className="font-display text-lg font-700 text-ink">Email</h2>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="focus-ring text-ink/70 underline decoration-sky hover:text-sky"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <div>
            <h2 className="font-display text-lg font-700 text-ink">Visit the workshop</h2>
            <address className="not-italic text-ink/70">
              {siteConfig.location.line1}
              <br />
              {siteConfig.location.line2}
              <br />
              {siteConfig.location.line3}
            </address>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border-2 border-wood-light">
          <iframe
            title="Kids Wood World workshop location"
            src={mapsSrc}
            width="100%"
            height="320"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
