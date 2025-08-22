// src/components/ProjectCard/ProjectSection.jsx
import React from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    bgImg: "https://solam.progressionstudios.com/wp-content/uploads/2022/01/roof-top-with-solar-panels-for-green-energy-2021-08-29-20-43-49-utc-700x800.jpg",
    title: "INSTALLATIONS",
    description: "Tile & Metal Roof Installations",
    link: "https://example.com/project1",
  },
  {
    bgImg: "https://solam.progressionstudios.com/wp-content/uploads/2022/01/africa-solar-energy-concept-2021-08-31-08-56-49-utc-1-700x800.jpg",
    title: "CONSULTING",
    description: "Commercial Solar Consulting",
    link: "https://example.com/project2",
  },
  {
    bgImg: "https://solam.progressionstudios.com/wp-content/uploads/2022/01/home-female-woman-computer-laptop-education-people-internet-young-technology-lifestyle-indoor-person_t20_8Oodmz-700x800.jpg",
    title: "CASE STUDY",
    description: "Solar Research Development.",
    link: "https://example.com/project3",
  },
  {
    bgImg: "https://solam.progressionstudios.com/wp-content/uploads/2022/01/worker-installing-solar-panels-2021-09-02-01-01-29-utc-700x800.jpg",
    title: "INSTALLATIONS",
    description: "Solar Panel Installations.",
    link: "https://example.com/project4",
  },
];

export default function ProjectSection() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className=" mb-5">
          <div className="text-warning fw-bold fs-3">___</div>
          <h1 className="fw-light fs-5 mt-3">RECENT PROJECTS</h1>
          <h2 className="fw-bold fs-1">Latest Case Studies</h2>
        </div>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-md-3" key={index}>
              <ProjectCard
                bgImg={project.bgImg}
                title={project.title}
                description={project.description}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
