import React, { useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "../../Component/Hero/HeroSection.jsx";
import projecthero from "../../assets/images/about-hero.jpg";
import ProjectCard from "../../Component/ProjectCard/ProjectCard.jsx";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  
  const allProjects = [
    {
      id: 1,
      bgImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/roof-top-with-solar-panels-for-green-energy-2021-08-29-20-43-49-utc-700x800.jpg",
      title: "INSTALLATIONS",
      description: "Tile & Metal Roof Installations",
      link: "https://example.com/project1",
      category: "Installations",
    },
    {
      id: 2,
      bgImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/africa-solar-energy-concept-2021-08-31-08-56-49-utc-1-700x800.jpg",
      title: "CONSULTING",
      description: "Commercial Solar Consulting",
      link: "https://example.com/project2",
      category: "Consulting",
    },
    {
      id: 3,
      bgImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/home-female-woman-computer-laptop-education-people-internet-young-technology-lifestyle-indoor-person_t20_8Oodmz-700x800.jpg",
      title: "CASE STUDY",
      description: "Solar Research Development.",
      link: "https://example.com/project3",
      category: "Case Study",
    },
    {
      id: 4,
      bgImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/worker-installing-solar-panels-2021-09-02-01-01-29-utc-700x800.jpg",
      title: "INSTALLATIONS",
      description: "Solar Panel Installations.",
      link: "https://example.com/project4",
      category: "Installations",
    },
    {
      id: 5,
      bgImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/working-tools-for-installing-solar-panels-2021-09-01-15-21-08-utc-1-700x800.jpg",
      title: "INSTALLATIONS",
      description: "Whole House Battery Installation",
      link: "#",
      category: "Installations",
    },
    {
      id: 6,
      bgImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/technology-child-family-mother-tablet-daughter-together-happy-kids-afro_t20_R6KbAd-700x800.jpg",
      title: "CASE STUDIES CONSULTING",
      description: "Green Tech Education",
      link: "#",
      category: "Consulting",
    },
  ];


  const categories = ["All", "Installations", "Consulting", "Case Study"];

  const filteredProjects =
    selectedCategory === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === selectedCategory);

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
      },
    }),
  };

  return (
    <>
      {/* Animated Hero */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <HeroSection
          className={"text-center h-75"}
          backgroundImage={projecthero}
          subheading={`PROJECTS`}
          paragraph={"Helping you save energy and keep the lights on"}
          showButton={false}
          showParagraph={true}
        />
      </motion.div>

      <div className="project-section mt-5">
        <div className="container">
          {/* Category Buttons */}
          <motion.div
            className="mb-4 d-flex gap-3 flex-wrap justify-content-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`btn ${
                  selectedCategory === category
                    ? "btn-warning"
                    : "btn-outline-warning"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Project Cards */}
          <div className="row g-4">
            {filteredProjects.map((project, index) => (
              <motion.div
                className="col-md-4"
                key={project.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
              >
                <ProjectCard
                  bgImg={project.bgImg}
                  title={project.title}
                  description={project.description}
                  link={project.link}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}