import FAQAccordion from "@/components/FAQAccordion";
import WhatsAppButton from "@/components/WhatsAppButton";
import { faq } from "@/data/faq";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about ordering custom kids' furniture from Kids Wood World: timelines, delivery, warranty and payment.",
};

export default function FAQPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-center font-hand text-2xl text-wood-dark">good to know</p>
      <h1 className="mt-1 text-center font-display text-4xl font-800 text-ink sm:text-5xl">
        Frequently Asked Questions
      </h1>

      <div className="mt-12">
        <FAQAccordion items={faq} />
      </div>

      <div className="mt-14 text-center">
        <p className="text-ink/70">Still have a question about your room?</p>
        <div className="mt-4 flex justify-center">
          <WhatsAppButton text="Ask us on WhatsApp" />
        </div>
      </div>
    </section>
  );
}
