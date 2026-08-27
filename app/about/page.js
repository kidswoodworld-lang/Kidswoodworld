import TrustPoints from "@/components/TrustPoints";
import WoodDivider from "@/components/WoodDivider";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: "Our Workshop",
  description:
    "Kids Wood World is the children's furniture arm of Najmat Al Sajaa Carpentry, handcrafting custom kids' bedroom furniture in Sharjah, UAE since our founding.",
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-5 pb-16 pt-16">
        <p className="font-hand text-2xl text-wood-dark">our story</p>
        <h1 className="mt-1 font-display text-4xl font-800 text-ink sm:text-5xl">
          A carpentry workshop that only builds for kids
        </h1>
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
          <p>
            {siteConfig.name} is the dedicated children's furniture brand of{" "}
            <strong>{siteConfig.parentCompany}</strong>, based in the Al Sajaa
            Industrial Area on Al Dhaid Road, Sharjah. While most furniture
            makers treat kids' rooms as an afterthought, it's the only thing
            we build.
          </p>
          <p>
            Every bunk bed, wardrobe and study unit that leaves our workshop
            is made to order — sized to your child's actual room, in a
            material and color palette you choose, not picked from a
            warehouse floor. We import our wood, laminate and fittings from
            Italy, Spain and Malaysia, and back every finished piece with a
            5-year warranty.
          </p>
          <p>
            No two rooms are the same, so no two projects are either. That's
            the whole reason Kids Wood World exists.
          </p>
        </div>
      </section>
      <WoodDivider />
      <TrustPoints />
    </>
  );
}
