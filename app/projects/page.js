import ProjectGrid from "@/components/ProjectGrid";
import { projects } from "@/data/projects";
import { categories } from "@/data/categories";

export const metadata = {
  title: "Delivered Projects",
  description:
    "Browse custom kids' bedroom furniture projects delivered by Kids Wood World across the UAE — bunk beds, wardrobes, study units and full room sets.",
};

export default async function ProjectsPage({ searchParams }) {
  const { category } = await searchParams;
  const initial = categories.some((c) => c.slug === category) ? category : "all";

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <p className="font-hand text-2xl text-wood-dark">our gallery</p>
      <h1 className="mt-1 font-display text-4xl font-800 text-ink sm:text-5xl">
        Delivered Projects
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/70">
        A selection of bunk beds, study units, storage and full room sets from
        our workshop. Tap any photo to see it full size.
      </p>
      <div className="mt-10">
        <ProjectGrid projects={projects} showFilters initialCategory={initial} />
      </div>
    </section>
  );
}
