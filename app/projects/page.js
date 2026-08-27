import ProjectGrid from "@/components/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Delivered Projects",
  description:
    "Browse custom kids' bedroom furniture projects delivered by Kids Wood World across the UAE — bunk beds, wardrobes, study units and full room sets.",
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <p className="font-hand text-2xl text-wood-dark">our gallery</p>
      <h1 className="mt-1 font-display text-4xl font-800 text-ink sm:text-5xl">
        Delivered Projects
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/70">
        These are placeholder entries — once your design zip is ready, each
        card here will show the real photos and details of a finished room.
      </p>
      <div className="mt-10">
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}
