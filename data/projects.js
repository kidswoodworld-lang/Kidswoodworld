// data/projects.js
// --- MODEL: delivered projects / design gallery ---
// This is a plain array so it's trivial to regenerate once the
// real project zip arrives: either hand-edit this file, or write
// a small script that reads the unzipped folder and outputs this
// same shape (see README "Adding your real projects").
//
// image: path into /public/images/projects/<slug>/cover.jpg
// gallery: additional images for the project detail view

export const projects = [
  {
    slug: "sample-project-1",
    title: "Coming soon: your first project",
    category: "bunk-beds",
    location: "Sharjah",
    year: "2026",
    summary:
      "This is a placeholder entry. Replace it with a real delivered project once photos are available.",
    image: "/images/projects/placeholder-1.jpg",
    gallery: [],
  },
  {
    slug: "sample-project-2",
    title: "Coming soon: your second project",
    category: "full-room-sets",
    location: "Dubai",
    year: "2026",
    summary:
      "This is a placeholder entry. Replace it with a real delivered project once photos are available.",
    image: "/images/projects/placeholder-2.jpg",
    gallery: [],
  },
  {
    slug: "sample-project-3",
    title: "Coming soon: your third project",
    category: "study-units",
    location: "Al Ain",
    year: "2025",
    summary:
      "This is a placeholder entry. Replace it with a real delivered project once photos are available.",
    image: "/images/projects/placeholder-3.jpg",
    gallery: [],
  },
];
