import MaterialsShowcase from "@/components/MaterialsShowcase";
import WoodDivider from "@/components/WoodDivider";
import TrustPoints from "@/components/TrustPoints";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Materials & Craftsmanship",
  description:
    "How Kids Wood World builds children's furniture: imported materials from Italy, Spain and Malaysia, safety-first joinery, and a 5-year warranty.",
};

export default function MaterialsPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-5 pb-10 pt-16 text-center">
        <p className="font-hand text-2xl text-wood-dark">the standard we build to</p>
        <h1 className="mt-1 font-display text-4xl font-800 text-ink sm:text-5xl">
          Materials & Craftsmanship
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/70">
          A kid's room takes more abuse than any other room in the house —
          climbing, jumping, slamming drawers. We build for that, not just
          for how a piece looks on delivery day.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton text="Ask about a material" />
        </div>
      </section>

      <MaterialsShowcase />
      <WoodDivider />
      <TrustPoints />
    </>
  );
}
