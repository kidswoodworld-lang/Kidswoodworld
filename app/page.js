import Hero from "@/components/Hero";
import WoodDivider from "@/components/WoodDivider";
import CategoryGrid from "@/components/CategoryGrid";
import StatsCounter from "@/components/StatsCounter";
import ProcessSteps from "@/components/ProcessSteps";
import TrustPoints from "@/components/TrustPoints";
import MaterialsShowcase from "@/components/MaterialsShowcase";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import ProjectGrid from "@/components/ProjectGrid";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";
import { projects } from "@/data/projects";
import { faq } from "@/data/faq";

export default function HomePage() {
  const preview = projects.slice(0, 3);
  const faqPreview = faq.slice(0, 4);

  return (
    <>
      <Hero />
      <StatsCounter />
      <WoodDivider />
      <CategoryGrid />
      <ProcessSteps />
      <MaterialsShowcase />
      <WoodDivider />
      <TrustPoints />
      <Testimonials />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-hand text-2xl text-wood-dark">recently delivered</p>
            <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
              A few rooms we've built
            </h2>
          </div>
          <Link
            href="/projects"
            className="focus-ring font-display font-700 text-ink underline decoration-coral decoration-4 underline-offset-4 hover:text-coral"
          >
            View all projects →
          </Link>
        </div>
        <ProjectGrid projects={preview} />
      </section>

      <WoodDivider />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-hand text-2xl text-wood-dark">good to know</p>
            <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
              Common questions
            </h2>
          </div>
          <Link
            href="/faq"
            className="focus-ring font-display font-700 text-ink underline decoration-sky decoration-4 underline-offset-4 hover:text-sky"
          >
            All FAQs →
          </Link>
        </div>
        <FAQAccordion items={faqPreview} />
      </section>

      <section className="bg-ink px-5 py-16 text-center text-paper">
        <h2 className="font-display text-3xl font-800 sm:text-4xl">
          Ready to design your child's room?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-paper/70">
          Message us on WhatsApp with your room size and ideas — we'll arrange
          a free site visit.
        </p>
        <div className="mt-7 flex justify-center">
          <WhatsAppButton text="Chat with our workshop" />
        </div>
      </section>
    </>
  );
}
